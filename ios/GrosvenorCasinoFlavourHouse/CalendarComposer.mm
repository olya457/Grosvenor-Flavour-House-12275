#import <React/RCTBridgeModule.h>
#import <React/RCTUtils.h>
#import <EventKit/EventKit.h>
#import <EventKitUI/EventKitUI.h>

@interface CalendarComposer : NSObject <RCTBridgeModule, EKEventEditViewDelegate>
@property(nonatomic, strong) EKEventStore *eventStore;
@property(nonatomic, copy) RCTPromiseResolveBlock pendingResolve;
@end

@implementation CalendarComposer
RCT_EXPORT_MODULE();
+ (BOOL)requiresMainQueueSetup { return NO; }
- (dispatch_queue_t)methodQueue { return dispatch_get_main_queue(); }

RCT_EXPORT_METHOD(present:(NSDictionary *)options
                  resolve:(RCTPromiseResolveBlock)resolve
                  reject:(RCTPromiseRejectBlock)reject) {
  if (self.pendingResolve) {
    reject(@"BUSY", @"Calendar editor is already open", nil);
    return;
  }
  UIViewController *presenter = RCTPresentedViewController();
  if (!presenter) {
    reject(@"UNAVAILABLE", @"No presentation window is available", nil);
    return;
  }
  self.eventStore = [[EKEventStore alloc] init];
  void (^showEditor)(void) = ^{
    dispatch_async(dispatch_get_main_queue(), ^{
      EKEvent *event = [EKEvent eventWithEventStore:self.eventStore];
      event.title = options[@"title"];
      event.location = options[@"location"];
      event.notes = options[@"notes"];
      event.startDate = [NSDate dateWithTimeIntervalSince1970:[options[@"start"] doubleValue] / 1000.0];
      event.endDate = [NSDate dateWithTimeIntervalSince1970:[options[@"end"] doubleValue] / 1000.0];
      EKEventEditViewController *editor = [[EKEventEditViewController alloc] init];
      editor.eventStore = self.eventStore;
      editor.event = event;
      editor.editViewDelegate = self;
      self.pendingResolve = resolve;
      [presenter presentViewController:editor animated:YES completion:nil];
    });
  };
  if (@available(iOS 17.0, *)) {
    showEditor();
  } else {
    [self.eventStore requestAccessToEntityType:EKEntityTypeEvent completion:^(BOOL granted, NSError *error) {
      if (granted) showEditor();
      else reject(@"DENIED", @"Calendar access was not granted", error);
    }];
  }
}

- (void)eventEditViewController:(EKEventEditViewController *)controller didCompleteWithAction:(EKEventEditViewAction)action {
  [controller dismissViewControllerAnimated:YES completion:nil];
  if (self.pendingResolve) self.pendingResolve(@{ @"action": action == EKEventEditViewActionSaved ? @"SAVED" : @"CANCELED" });
  self.pendingResolve = nil;
  self.eventStore = nil;
}
@end
