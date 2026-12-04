export const BRAND_ASSETS = {
  logo: '/src/assets/images/substudio_logo_1796347320414.jpg',
  banner: '/src/assets/images/substudio_banner_1796347324541.jpg',
  welcome: '/src/assets/images/substudio_welcome_1796347325222.jpg',
  lateral: '/src/assets/images/substudio_lateral_1796347327283.jpg',
  soporte: '/src/assets/images/substudio_soporte_1796347329590.jpg',
  launcher: '/src/assets/images/substudio_launcher_1796347327349.jpg',
} as const;

export type BrandAssetKey = keyof typeof BRAND_ASSETS;

export interface BrandAssetItem {
  key: BrandAssetKey;
  src: string;
  downloadName: string;
  aspectClass: string;
  ratioLabel: string;
}

export const BRAND_ASSET_LIST: BrandAssetItem[] = [
  {
    key: 'banner',
    src: BRAND_ASSETS.banner,
    downloadName: 'SubStudioBanner.jpg',
    aspectClass: 'aspect-video',
    ratioLabel: '16:9',
  },
  {
    key: 'welcome',
    src: BRAND_ASSETS.welcome,
    downloadName: 'SubStudioWelcome.jpg',
    aspectClass: 'aspect-video',
    ratioLabel: '16:9',
  },
  {
    key: 'soporte',
    src: BRAND_ASSETS.soporte,
    downloadName: 'SubStudioSoporte.jpg',
    aspectClass: 'aspect-video',
    ratioLabel: '16:9',
  },
  {
    key: 'logo',
    src: BRAND_ASSETS.logo,
    downloadName: 'substudio-logo.jpg',
    aspectClass: 'aspect-square',
    ratioLabel: '1:1',
  },
  {
    key: 'launcher',
    src: BRAND_ASSETS.launcher,
    downloadName: 'SubStudioLauncher.jpg',
    aspectClass: 'aspect-square',
    ratioLabel: '1:1',
  },
  {
    key: 'lateral',
    src: BRAND_ASSETS.lateral,
    downloadName: 'SubStudioLateral.jpg',
    aspectClass: 'aspect-[2/3]',
    ratioLabel: '2:3',
  },
];
