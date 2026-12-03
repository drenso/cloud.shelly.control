import type { RpcChannel } from '../../../rpc/channel/RpcChannel.js';
import { createRequestFrame, type ResponseSuccessFrame } from '../../../rpc/Rpc.js';
import type { IRDeviceConfig } from '../IRDevice.js';

export type IRDeviceSetConfigParams = {
  config: Partial<Omit<IRDeviceConfig, 'id'>>;
};

export type IRDeviceSetConfigResponse = {
  restart_required: boolean;
};

/**
 * Update the component's configuration
 */
export default async function SetConfig(
  channel: RpcChannel,
  id: number,
  params: IRDeviceSetConfigParams,
): Promise<ResponseSuccessFrame<IRDeviceSetConfigResponse>> {
  const requestFrame = createRequestFrame('IRDevice.SetConfig', { ...params, id });
  return channel.sendRequestFrame(requestFrame);
}
