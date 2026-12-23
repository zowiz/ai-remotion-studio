import {Config} from '@remotion/cli/config';

// Keep Studio preview and GUI renders pointed at this project's public assets.
Config.setPublicDir('./public');
Config.setVideoImageFormat('png');
Config.setOverwriteOutput(true);
