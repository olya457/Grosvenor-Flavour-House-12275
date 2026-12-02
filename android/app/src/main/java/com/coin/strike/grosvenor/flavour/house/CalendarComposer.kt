package com.coin.strike.grosvenor.flavour.house

import android.content.Intent
import android.provider.CalendarContract
import com.facebook.react.ReactPackage
import com.facebook.react.bridge.NativeModule
import com.facebook.react.bridge.Promise
import com.facebook.react.bridge.ReactApplicationContext
import com.facebook.react.bridge.ReactContextBaseJavaModule
import com.facebook.react.bridge.ReactMethod
import com.facebook.react.bridge.ReadableMap
import com.facebook.react.uimanager.ViewManager

class CalendarComposer(context: ReactApplicationContext) : ReactContextBaseJavaModule(context) {
  override fun getName() = "CalendarComposer"

  @ReactMethod
  fun present(options: ReadableMap, promise: Promise) {
    val activity = reactApplicationContext.currentActivity
    if (activity == null) {
      promise.reject("UNAVAILABLE", "No activity is available")
      return
    }
    activity.runOnUiThread {
      try {
        val intent = Intent(Intent.ACTION_INSERT).apply {
          data = CalendarContract.Events.CONTENT_URI
          putExtra(CalendarContract.Events.TITLE, options.getString("title"))
          putExtra(CalendarContract.Events.EVENT_LOCATION, options.getString("location"))
          putExtra(CalendarContract.Events.DESCRIPTION, options.getString("notes"))
          putExtra(CalendarContract.EXTRA_EVENT_BEGIN_TIME, options.getDouble("start").toLong())
          putExtra(CalendarContract.EXTRA_EVENT_END_TIME, options.getDouble("end").toLong())
        }
        activity.startActivity(intent)
        promise.resolve("OPENED")
      } catch (error: Exception) {
        promise.reject("UNAVAILABLE", "No calendar application is available", error)
      }
    }
  }
}

class CalendarComposerPackage : ReactPackage {
  override fun createNativeModules(context: ReactApplicationContext): List<NativeModule> = listOf(CalendarComposer(context))
  override fun createViewManagers(context: ReactApplicationContext): List<ViewManager<*, *>> = emptyList()
}
