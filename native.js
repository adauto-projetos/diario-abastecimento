// Ponte nativa do APK (o esbuild junta em www/native.bundle.js).
import { Capacitor } from '@capacitor/core';
import { Filesystem, Directory, Encoding } from '@capacitor/filesystem';
import { Share } from '@capacitor/share';
import { EmailComposer } from 'capacitor-email-composer';
window.NativeApp = { isNative: Capacitor.isNativePlatform(), Filesystem, Directory, Encoding, Share, EmailComposer };
