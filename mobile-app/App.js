import React, { useRef, useState, useEffect } from 'react';
import {
  StyleSheet,
  View,
  SafeAreaView,
  BackHandler,
  ActivityIndicator,
  Text,
  TouchableOpacity,
  Platform,
  StatusBar as RNStatusBar
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { WebView } from 'react-native-webview';

const APP_URL = 'https://aegis-wear-ai-os.vercel.app';

export default function App() {
  const webViewRef = useRef(null);
  const [canGoBack, setCanGoBack] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    if (Platform.OS !== 'android') return;

    const onBackPress = () => {
      if (canGoBack && webViewRef.current) {
        webViewRef.current.goBack();
        return true;
      }
      return false;
    };

    const subscription = BackHandler.addEventListener('hardwareBackPress', onBackPress);
    return () => subscription.remove();
  }, [canGoBack]);

  const handleRetry = () => {
    setHasError(false);
    setIsLoading(true);
    if (webViewRef.current) {
      webViewRef.current.reload();
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="light" backgroundColor="#FF3F6C" />
      <View style={styles.webViewWrapper}>
        {hasError ? (
          <View style={styles.errorContainer}>
            <Text style={styles.errorTitle}>Connection Unavailable</Text>
            <Text style={styles.errorSubtitle}>
              Please check your internet connection to load AegisWear OS.
            </Text>
            <TouchableOpacity style={styles.retryButton} onPress={handleRetry} activeOpacity={0.85}>
              <Text style={styles.retryText}>Retry Connection</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <WebView
            ref={webViewRef}
            source={{ uri: APP_URL }}
            style={styles.webView}
            javaScriptEnabled={true}
            domStorageEnabled={true}
            databaseEnabled={true}
            sharedCookiesEnabled={true}
            thirdPartyCookiesEnabled={true}
            cacheMode="LOAD_NO_CACHE"
            allowsBackForwardNavigationGestures={true}
            pullToRefreshEnabled={false}
            overScrollMode="never"
            setSupportMultipleWindows={false}
            onNavigationStateChange={(navState) => setCanGoBack(navState.canGoBack)}
            onLoadEnd={() => setIsLoading(false)}
            onError={() => {
              setIsLoading(false);
              setHasError(true);
            }}
          />
        )}

        {isLoading && !hasError && (
          <View style={styles.loadingOverlay}>
            <View style={styles.brandBadge}>
              <Text style={styles.brandText}>AegisWear</Text>
            </View>
            <ActivityIndicator size="large" color="#FFFFFF" style={{ marginTop: 18 }} />
            <Text style={styles.loadingLabel}>Loading Store Operations...</Text>
          </View>
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FF3F6C',
    paddingTop: Platform.OS === 'android' ? RNStatusBar.currentHeight || 0 : 0
  },
  webViewWrapper: {
    flex: 1,
    backgroundColor: '#EAEFF8'
  },
  webView: {
    flex: 1,
    backgroundColor: '#EAEFF8'
  },
  loadingOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: '#FF3F6C',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 10
  },
  brandBadge: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingHorizontal: 22,
    paddingVertical: 10,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.45)'
  },
  brandText: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: '800',
    letterSpacing: -0.4
  },
  loadingLabel: {
    color: 'rgba(255,255,255,0.92)',
    marginTop: 12,
    fontSize: 13,
    fontWeight: '600'
  },
  errorContainer: {
    flex: 1,
    backgroundColor: '#EAEFF8',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 28
  },
  errorTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: '#1E2538',
    marginBottom: 8
  },
  errorSubtitle: {
    fontSize: 14,
    color: '#64748B',
    textAlign: 'center',
    marginBottom: 22,
    lineHeight: 20
  },
  retryButton: {
    backgroundColor: '#FF3F6C',
    paddingHorizontal: 26,
    paddingVertical: 13,
    borderRadius: 999
  },
  retryText: {
    color: '#FFFFFF',
    fontWeight: '800',
    fontSize: 14
  }
});
