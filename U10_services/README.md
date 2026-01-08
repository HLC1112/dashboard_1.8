# U10_services 目录结构说明

## 目录用途
管理前端非组件服务，如蓝牙、推送通知、地理定位等基础设施服务。

## 目录结构规范

```
U10_services/
├── S_1/                           # 服务1（例如：蓝牙服务）
│   ├── S_1_M_0.vue                # 启动蓝牙模块并加载方法
│   ├── S_1_M_1_control.ts         # 负责蓝牙连接等基础方法
│   ├── S_1_M_2_U4_store.ts        # 蓝牙和U4_store的接口
│   ├── S_1_M_3_U9_domain.ts       # 蓝牙和U9_domain的接口
│   └── S_1_M_4_U2_components.ts   # 蓝牙和U2_components的接口
├── infrastructure/                 # 技术细节层（硬件/HTTP/DB）
│   ├── bluetooth/
│   │   └── bluetoothCore.js       # 蓝牙硬件管理服务
│   └── notification/
│       └── notificationCore.js
└── application/                    # 应用层（用例/编排/状态同步）
    ├── bluetoothAppSvc.js         # 蓝牙对象发送接收服务
    └── notificationAppSvc.js
```

## 服务模块命名规范

- S_1: 蓝牙服务
- S_2: 推送通知服务  
- S_3: 地理定位服务
- S_4: 文件上传服务
- 依此类推...

## 使用示例

### 创建新服务模块

```typescript
// S_1_M_1_control.ts - 蓝牙控制逻辑
export class BluetoothControl {
  async connect(deviceId: string) {
    // 连接逻辑
  }
  
  async disconnect() {
    // 断开逻辑
  }
  
  async sendData(data: any) {
    // 发送数据
  }
}
```

### 在组件中使用服务

```typescript
// P_5_C_1_U10_service.ts - 组件与服务的接口
import { BluetoothControl } from '../../../U10_services/S_1/S_1_M_1_control';

export const bluetoothService = new BluetoothControl();

export const connectBluetooth = async (deviceId: string) => {
  return await bluetoothService.connect(deviceId);
};
```

## 分层架构说明

### Infrastructure 层
- 负责与硬件、外部API、数据库等技术细节交互
- 不包含业务逻辑
- 可被多个应用服务复用

### Application 层
- 负责业务用例的编排
- 协调 infrastructure 层和 domain 层
- 管理状态同步

## 注意事项

1. **单一职责**: 每个服务模块只负责一个技术领域
2. **接口隔离**: 使用 `_U2_components.ts`、`_U4_store.ts` 等文件隔离依赖
3. **依赖方向**: Infrastructure 层不依赖其他层，Application 层可依赖 Infrastructure 和 Domain
4. **错误处理**: 服务层必须处理所有可能的错误并提供友好的错误信息
