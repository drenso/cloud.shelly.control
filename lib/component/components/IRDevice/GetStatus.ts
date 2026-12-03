import type { RpcChannel } from '../../../rpc/channel/RpcChannel.js';
import { createRequestFrame, type ResponseSuccessFrame } from '../../../rpc/Rpc.js';
import type { IRDeviceStatus } from '../IRDevice.js';

/**
 * Obtain the component's status
 */
export default async function GetStatus(
  channel: RpcChannel,
  id: number,
): Promise<ResponseSuccessFrame<IRDeviceStatus>> {
  const requestFrame = createRequestFrame('IRDevice.GetStatus', { id });
  return channel.sendRequestFrame(requestFrame);
}
