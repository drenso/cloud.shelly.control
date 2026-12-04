import type { RpcChannel } from '../../../rpc/channel/RpcChannel.js';
import { createRequestFrame, type ResponseSuccessFrame } from '../../../rpc/Rpc.js';

export type IRAddDeviceParams = {
  /** Configuration for the new device */
  config: {
    /**
     * Name of the IR device (e.g., "Living Room TV", "Bedroom AC").
     *
     * name length should not exceed 64 chars.
     */
    name: string;
    /**
     * Kind of appliance the IR device controls (e.g., "tv", "ac", "fan").
     *
     * See IRDevice configuration.
     * type length should not exceed 64 chars.
     */
    type?: string | null;
    /**
     * Model of the device the codes are imported from (e.g., from an IR library).
     *
     * See IRDevice configuration.
     * model length should not exceed 64 chars.
     */
    model?: string | null;
  };
  /**
   * Identifier for the new component.
   *
   * Accepted range: [200..299].
   * If omitted, the first free ID will be used.
   */
  id?: number;
};

export type IRAddDeviceResponse = {
  /** Identifier of the created IRDevice component */
  id: number;
};

/**
 * Update the component's configuration
 */
export default async function AddDevice(
  channel: RpcChannel,
  params: IRAddDeviceParams,
): Promise<ResponseSuccessFrame<IRAddDeviceResponse>> {
  const requestFrame = createRequestFrame('IR.AddDevice', params);
  return channel.sendRequestFrame(requestFrame);
}
