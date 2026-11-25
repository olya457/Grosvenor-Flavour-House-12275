import { Alert, Linking, Share } from 'react-native';
import { LearningResource, learningResources } from '../data/learning';
export async function openResource(resource: LearningResource) {
  if (
    !learningResources.some(
      item => item.id === resource.id && item.url === resource.url,
    )
  )
    return;
  try {
    await Linking.openURL(resource.url);
  } catch {
    Alert.alert(
      'Could not open this link',
      'Check your connection or share the link to open it in another browser.',
      [
        { text: 'Close', style: 'cancel' },
        {
          text: 'Share Link',
          onPress: () => {
            Share.share({
              message: `${resource.title}\n${resource.url}`,
            }).catch(() => Alert.alert('Unable to share', 'Please try again.'));
          },
        },
      ],
    );
  }
}
