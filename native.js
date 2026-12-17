// Ponte nativa do APK (o esbuild junta em www/native.bundle.js).
import { Capacitor } from '@capacitor/core';
import { Filesystem, Directory, Encoding } from '@capacitor/filesystem';
import { Share } from '@capacitor/share';
window.NativeApp = { isNative: Capacitor.isNativePlatform(), Filesystem, Directory, Encoding, Share };
