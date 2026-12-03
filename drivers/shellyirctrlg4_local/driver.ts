import ShellyLocalDriver from '../../lib/local/LocalDriver.js';
import type { ShellyLocalListDeviceProperties } from '../../lib/types.js';
import type { ShellyGetComponentsResponseComponent } from '../../lib/component/components/Shelly/GetComponents.js';
import IRDevice, { type IRDeviceConfig } from '../../lib/component/components/IRDevice.js';
import IRCode, { type IRCodeConfig } from '../../lib/component/components/IRCode.js';

export default class ShellyIrControllerGen4LocalDriver extends ShellyLocalDriver {
  protected componentsToSplit: string[] = [IRDevice.key, IRCode.key];

  public async assembleHomeyDevices(
    selectedDevice: ShellyLocalListDeviceProperties,
    components: ShellyGetComponentsResponseComponent[],
  ): Promise<ShellyLocalListDeviceProperties[]> {
    const subDevices: ShellyLocalListDeviceProperties[] = [];
    const id = selectedDevice.data.id;

    const irCodeComponents = components.filter(component => {
      const [componentType] = component.key.split(':') as [string, `${number}` | undefined];
      return componentType === IRCode.key;
    });

    // Create a sub-device for each IR device
    for (const component of components) {
      const [componentType, componentId] = component.key.split(':') as [string, `${number}` | undefined];
      if (componentType === IRDevice.key) {
        const irDeviceId = parseInt(componentId!, 10);
        const subdeviceId = `${id}:${IRDevice.key}:${irDeviceId}`;

        const config = component.config as IRDeviceConfig;
        const subdeviceName = config.name;

        const irDeviceCodes = irCodeComponents
          .filter(component => {
            const codeConfig = component.config as IRCodeConfig;
            return codeConfig.device_id === irDeviceId;
          })
          .map(component => {
            return component.key;
          });

        subDevices.push({
          name: `${selectedDevice.name} - ${subdeviceName}`,
          data: {
            id: subdeviceId,
            parent: selectedDevice.data.id,
            subdevice_id: parseInt(componentId!, 10),
          },
          icon: `../../../assets/drivers/${this.baseDriverId}/icon.svg`,
          store: {
            ...selectedDevice.store,
            components: [component.key, ...irDeviceCodes],
          },
          capabilities: ['button.restart'],
          settings: {
            energy_cumulative_include: this.cumulativeEnergyByDefault,
          },
        });
      }
    }

    // Assign components that do not belong to a specific switch to all sub-devices
    for (const component of components) {
      const [componentType] = component.key.split(':') as [string, `${number}` | undefined];
      if (!this.componentsToSplit.includes(componentType)) {
        for (const subDevice of subDevices) {
          subDevice.store.components.push(component.key);
        }
      }
    }

    return subDevices;
  }
}
