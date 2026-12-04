import type { RpcChannel } from '../../../rpc/channel/RpcChannel.js';
import { createRequestFrame, type ResponseSuccessFrame } from '../../../rpc/Rpc.js';

export type IRDeleteDeviceParams = {
  /** Identifier of the IR device to delete. */
  id: number;
};

/**
 * Update the component's configuration
 */
export default async function DeleteDevice(
  channel: RpcChannel,
  params: IRDeleteDeviceParams,
): Promise<ResponseSuccessFrame<null>> {
  const requestFrame = createRequestFrame('IR.DeleteDevice', params);
  return channel.sendRequestFrame(requestFrame);
}
