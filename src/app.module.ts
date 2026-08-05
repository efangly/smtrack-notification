import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PrismaModule } from './prisma/prisma.module';
import { InfluxdbModule } from './influxdb/influxdb.module';
import { HealthModule } from './health/health.module';
import { FirebaseModule } from './firebase/firebase.module';
import { ConfigModule } from '@nestjs/config';
import { SocketModule } from './socket/socket.module';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { ScheduleModule } from '@nestjs/schedule';

@Module({
  imports: [
    ConfigModule.forRoot(),
    ScheduleModule.forRoot(),
    PrismaModule,
    InfluxdbModule,
    HealthModule,
    FirebaseModule,
    SocketModule,
    ClientsModule.register([
      {
        name: 'RABBITMQ_SERVICE',
        transport: Transport.RMQ,
        options: {
          urls: [process.env.RABBITMQ],
          queue: 'backup_queue',
          queueOptions: { durable: true }
        }
      },
      {
        name: 'RABBITMQ_V2_SERVICE',
        transport: Transport.RMQ,
        options: {
          urls: [process.env.RABBITMQ_V2],
          queue: 'log_queue',
          queueOptions: { durable: true }
        }
      }
    ]),
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
