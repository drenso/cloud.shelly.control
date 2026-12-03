import type { RpcChannel } from '../../../rpc/channel/RpcChannel.js';
import { createRequestFrame, type ResponseSuccessFrame } from '../../../rpc/Rpc.js';
import type { IRDeviceConfig } from '../IRDevice.js';

/**
 * Obtain the component's configuration
 */
export default async function GetConfig(
  channel: RpcChannel,
  id: number,
): Promise<ResponseSuccessFrame<IRDeviceConfig>> {
  const requestFrame = createRequestFrame('IRDevice.GetConfig', { id });
  return channel.sendRequestFrame(requestFrame);
}
