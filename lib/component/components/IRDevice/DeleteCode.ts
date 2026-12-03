import type { RpcChannel } from '../../../rpc/channel/RpcChannel.js';
import { createRequestFrame, type ResponseSuccessFrame } from '../../../rpc/Rpc.js';

export type IRDeviceDeleteCodeParams = {
  /**
   * Name of the code to delete.
   */
  name: string;
};

/**
 * Update the component's configuration
 */
export default async function DeleteCode(
  channel: RpcChannel,
  id: number,
  params: IRDeviceDeleteCodeParams,
): Promise<ResponseSuccessFrame<null>> {
  const requestFrame = createRequestFrame('IRDevice.DeleteCode', { ...params, id });
  return channel.sendRequestFrame(requestFrame);
}
