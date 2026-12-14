import ShellyCameraLocalDriver from '../shellycamera_local/driver.js';

/**
 * Extends the ShellyCameraLocalDriver class as the devices are similar.
 * However, this device lacks night vision IR LEDs.
 */
export default class ShellyWindowCameraLocalDriver extends ShellyCameraLocalDriver {}
