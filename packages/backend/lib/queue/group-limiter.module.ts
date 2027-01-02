import { type DynamicModule, Module } from '@nestjs/common';
import { GROUP_LIMITER_OPTIONS, type GroupLimiterOptions, GroupLimiterService } from './group-limiter.service';

export type GroupLimiterRegisterOptions = GroupLimiterOptions;

@Module({})
export class GroupLimiterModule {
  static register(options: GroupLimiterRegisterOptions): DynamicModule {
    return {
      module: GroupLimiterModule,
      providers: [{ provide: GROUP_LIMITER_OPTIONS, useValue: options }, GroupLimiterService],
      exports: [GroupLimiterService],
    };
  }
}
