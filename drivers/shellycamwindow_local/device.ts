import ShellyCameraLocalDevice from '../shellycamera_local/device.js';

/**
 * Extends the ShellyCameraLocalDevice class as the devices are similar.
 * However, this device lacks night vision IR LEDs.
 */
export default class ShellyWindowCameraLocalDevice extends ShellyCameraLocalDevice {}
