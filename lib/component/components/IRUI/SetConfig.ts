import type { RpcChannel } from '../../../rpc/channel/RpcChannel.js';
import { createRequestFrame, type ResponseSuccessFrame } from '../../../rpc/Rpc.js';
import type { RecursivePartial } from '../../../util.js';
import type { AllowedPrimitives } from '../../Component.js';
import type { IRUIConfig } from '../IRUI.js';

export type IRUISetConfigParams = {
  config: RecursivePartial<IRUIConfig, AllowedPrimitives>;
};

export type IRUISetConfigResponse = {
  restart_required: boolean;
};

/**
 * Update the component's configuration
 */
export default async function SetConfig(
  channel: RpcChannel,
  params: IRUISetConfigParams,
): Promise<ResponseSuccessFrame<IRUISetConfigResponse>> {
  const requestFrame = createRequestFrame('IRUI.SetConfig', params);
  return channel.sendRequestFrame(requestFrame);
}
