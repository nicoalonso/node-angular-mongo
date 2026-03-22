// istanbul ignore file
import { APP_FILTER } from '@nestjs/core';
import { Logger, MiddlewareConsumer, Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import { EventEmitterModule } from '@nestjs/event-emitter';
import { ClientsModule, Transport } from '@nestjs/microservices';
import session from 'express-session';
import MongoStore from 'connect-mongo';
// Config
import config from '../config';
import {
  Configuration,
  Database,
  TransportConfig,
} from '../config/configuration';
// Domain bus
import { DomainBus } from '@/Domain/Bus/domain-bus';
// Domain repositories
import { UserRepository } from '@/Domain/User/user-repository';
import { AuthorRepository } from '@/Domain/Author/author.repository';
import { EditorialRepository } from '@/Domain/Editorial/editorial.repository';
import { BookRepository } from '@/Domain/Book/book.repository';
import { ProviderRepository } from '@/Domain/Provider/provider.repository';
import { PurchaseRepository } from '@/Domain/Purchase/purchase.repository';
import { PurchaseLineRepository } from '@/Domain/Purchase/purchase-line.repository';
import { SequenceNumberRepository } from '@/Domain/Sequence/sequence-number.repository';
import { CustomerRepository } from '@/Domain/Customer/customer.repository';
import { SaleRepository } from '@/Domain/Sale/sale.repository';
import { SaleLineRepository } from '@/Domain/Sale/sale-line.repository';
import { BorrowRepository } from '@/Domain/Borrow/borrow.repository';
import { BorrowLineRepository } from '@/Domain/Borrow/borrow-line.repository';
// Domain services
import { BookInspectFactory } from '@/Domain/Services/BookInspector/book-inspect-factory';
// Uses cases
import { UserRead } from '@/Application/User/Reader/user-read';
import { UserLogout } from '@/Application/User/Logout/user-logout';
import { AuthorList } from '@/Application/Author/List/author-list';
import { AuthorRead } from '@/Application/Author/Reader/author-read';
import { AuthorCreate } from '@/Application/Author/Creator/author-create';
import { AuthorUpdate } from '@/Application/Author/Updater/author-update';
import { AuthorDelete } from '@/Application/Author/Eraser/author-delete';
import { EditorialList } from '@/Application/Editorial/List/editorial-list';
import { EditorialRead } from '@/Application/Editorial/Reader/editorial-read';
import { EditorialCreate } from '@/Application/Editorial/Creator/editorial-create';
import { EditorialUpdate } from '@/Application/Editorial/Updater/editorial-update';
import { EditorialDelete } from '@/Application/Editorial/Eraser/editorial-delete';
import { BookList } from '@/Application/Book/List/book-list';
import { BookRead } from '@/Application/Book/Reader/book-read';
import { BookCreate } from '@/Application/Book/Creator/book-create';
import { BookUpdate } from '@/Application/Book/Updater/book-update';
import { BookDelete } from '@/Application/Book/Eraser/book-delete';
import { BookAvailable } from '@/Application/Book/Available/book-available';
import { BookInventory } from '@/Application/Book/Inventory/book-inventory';
import { BookInventoryHandler } from '@/Application/Book/Inventory/book-inventory.handler';
import { ProviderList } from '@/Application/Provider/List/provider-list';
import { ProviderRead } from '@/Application/Provider/Reader/provider-read';
import { ProviderCreate } from '@/Application/Provider/Creator/provider-create';
import { ProviderUpdate } from '@/Application/Provider/Updater/provider-update';
import { ProviderDelete } from '@/Application/Provider/Eraser/provider-delete';
import { PurchaseList } from '@/Application/Purchase/List/purchase-list';
import { PurchaseRead } from '@/Application/Purchase/Reader/purchase-read';
import { PurchaseCreate } from '@/Application/Purchase/Creator/purchase-create';
import { PurchaseUpdate } from '@/Application/Purchase/Updater/purchase-update';
import { PurchaseDelete } from '@/Application/Purchase/Eraser/purchase-delete';
import { PurchaseSupply } from '@/Application/Purchase/Supplier/purchase-supply';
import { PurchaseSupplyHandler } from '@/Application/Purchase/Supplier/purchase-supply.handler';
import { SequenceSimulate } from '@/Application/Sequence/Simulator/sequence-simulate';
import { CustomerList } from '@/Application/Customer/List/customer-list';
import { CustomerRead } from '@/Application/Customer/Reader/customer-read';
import { CustomerCreate } from '@/Application/Customer/Creator/customer-create';
import { CustomerUpdate } from '@/Application/Customer/Updater/customer-update';
import { CustomerDelete } from '@/Application/Customer/Eraser/customer-delete';
import { SaleList } from '@/Application/Sale/List/sale-list';
import { SaleRead } from '@/Application/Sale/Reader/sale-read';
import { SaleCreate } from '@/Application/Sale/Creator/sale-create';
import { SaleConsume } from '@/Application/Sale/Consumer/sale-consume';
import { SaleConsumeHandler } from '@/Application/Sale/Consumer/sale-consume.handler';
import { BorrowList } from '@/Application/Borrow/List/borrow-list';
import { BorrowRead } from '@/Application/Borrow/Reader/borrow-read';
import { BorrowCreate } from '@/Application/Borrow/Creator/borrow-create';
import { BorrowCheckin } from '@/Application/Borrow/CheckIn/borrow-checkin';
import { BorrowPenalty } from '@/Application/Borrow/Sanctioner/borrow-penalty';
import { BorrowPenaltyHandler } from '@/Application/Borrow/Sanctioner/borrow-penalty.handler';
// Session Repositories
import { SessionUserRepository } from '@/Infrastructure/Persistence/Session/session-user-repository';
// MongoDB Repositories
import { MongoAuthorRepository } from '@/Infrastructure/Persistence/Mongoose/Repository/mongo-author.repository';
import { MongoEditorialRepository } from '@/Infrastructure/Persistence/Mongoose/Repository/mongo-editorial.repository';
import { MongoBookRepository } from '@/Infrastructure/Persistence/Mongoose/Repository/mongo-book.repository';
import { MongoProviderRepository } from '@/Infrastructure/Persistence/Mongoose/Repository/mongo-provider.repository';
import { MongoPurchaseRepository } from '@/Infrastructure/Persistence/Mongoose/Repository/mongo-purchase.repository';
import { MongoPurchaseLineRepository } from '@/Infrastructure/Persistence/Mongoose/Repository/mongo-purchase-line.repository';
import { MongoSequenceNumberRepository } from '@/Infrastructure/Persistence/Mongoose/Repository/mongo-sequence-number.repository';
import { MongoCustomerRepository } from '@/Infrastructure/Persistence/Mongoose/Repository/mongo-customer.repository';
import { MongoSaleRepository } from '@/Infrastructure/Persistence/Mongoose/Repository/mongo-sale.repository';
import { MongoSaleLineRepository } from '@/Infrastructure/Persistence/Mongoose/Repository/mongo-sale-line.repository';
import { MongoBorrowRepository } from '@/Infrastructure/Persistence/Mongoose/Repository/mongo-borrow.repository';
import { MongoBorrowLineRepository } from '@/Infrastructure/Persistence/Mongoose/Repository/mongo-borrow-line.repository';
// MongoDB Schemas
import { AuthorSchema } from '@/Infrastructure/Persistence/Mongoose/Mapping/author.schema';
import { EditorialSchema } from '@/Infrastructure/Persistence/Mongoose/Mapping/editorial.schema';
import { BookSchema } from '@/Infrastructure/Persistence/Mongoose/Mapping/book.schema';
import { ProviderSchema } from '@/Infrastructure/Persistence/Mongoose/Mapping/provider.schema';
import { PurchaseSchema } from '@/Infrastructure/Persistence/Mongoose/Mapping/purchase.schema';
import { PurchaseLineSchema } from '@/Infrastructure/Persistence/Mongoose/Mapping/purchase-line.schema';
import { SequenceNumberSchema } from '@/Infrastructure/Persistence/Mongoose/Mapping/sequence-number.schema';
import { CustomerSchema } from '@/Infrastructure/Persistence/Mongoose/Mapping/customer.schema';
import { SaleSchema } from '@/Infrastructure/Persistence/Mongoose/Mapping/sale.schema';
import { SaleLineSchema } from '@/Infrastructure/Persistence/Mongoose/Mapping/sale-line.schema';
import { BorrowSchema } from '@/Infrastructure/Persistence/Mongoose/Mapping/borrow.schema';
import { BorrowLineSchema } from '@/Infrastructure/Persistence/Mongoose/Mapping/borrow-line.schema';
// Guards
import { AuthGuard } from '@/Infrastructure/Guard/auth.guard';
// Services
import { CustomAuthenticator } from '@/Infrastructure/Security/custom-authenticator';
import { LibrarySerializer } from '@/Infrastructure/Serializer/library-serializer';
// Interceptors
import { HttpExceptionFilter } from '@/Infrastructure/Interceptor/HttpExceptionFilter';
// Bus
import { LibraryDomainBus } from '@/Infrastructure/Bus/library-domain-bus';
// Event Handlers
import { LibraryEventHandler } from '@/Infrastructure/EventHandler/library.event-handler';
// Controllers
import { DefaultController } from '@/Infrastructure/Controller/default.controller';
import { UserLoginController } from '@/Infrastructure/Controller/V1/User/user-login.controller';
import { UserLogoutController } from '@/Infrastructure/Controller/V1/User/user-logout.controller';
import { AuthorListController } from '@/Infrastructure/Controller/V1/Author/author-list.controller';
import { AuthorReadController } from '@/Infrastructure/Controller/V1/Author/author-read.controller';
import { AuthorCreateController } from '@/Infrastructure/Controller/V1/Author/author-create.controller';
import { AuthorUpdateController } from '@/Infrastructure/Controller/V1/Author/author-update.controller';
import { AuthorDeleteController } from '@/Infrastructure/Controller/V1/Author/author-delete.controller';
import { EditorialListController } from '@/Infrastructure/Controller/V1/Editorial/editorial-list.controller';
import { EditorialReadController } from '@/Infrastructure/Controller/V1/Editorial/editorial-read.controller';
import { EditorialCreateController } from '@/Infrastructure/Controller/V1/Editorial/editorial-create.controller';
import { EditorialUpdateController } from '@/Infrastructure/Controller/V1/Editorial/editorial-update.controller';
import { EditorialDeleteController } from '@/Infrastructure/Controller/V1/Editorial/editorial-delete.controller';
import { BookListController } from '@/Infrastructure/Controller/V1/Book/book-list.controller';
import { BookReadController } from '@/Infrastructure/Controller/V1/Book/book-read.controller';
import { BookCreateController } from '@/Infrastructure/Controller/V1/Book/book-create.controller';
import { BookUpdateController } from '@/Infrastructure/Controller/V1/Book/book-update.controller';
import { BookDeleteController } from '@/Infrastructure/Controller/V1/Book/book-delete.controller';
import { BookAvailableController } from '@/Infrastructure/Controller/V1/Book/book-available.controller';
import { ProviderListController } from '@/Infrastructure/Controller/V1/Provider/provider-list.controller';
import { ProviderReadController } from '@/Infrastructure/Controller/V1/Provider/provider-read.controller';
import { ProviderCreateController } from '@/Infrastructure/Controller/V1/Provider/provider-create.controller';
import { ProviderUpdateController } from '@/Infrastructure/Controller/V1/Provider/provider-update.controller';
import { ProviderDeleteController } from '@/Infrastructure/Controller/V1/Provider/provider-delete.controller';
import { PurchaseListController } from '@/Infrastructure/Controller/V1/Purchase/purchase-list.controller';
import { PurchaseReadController } from '@/Infrastructure/Controller/V1/Purchase/purchase-read.controller';
import { PurchaseCreateController } from '@/Infrastructure/Controller/V1/Purchase/purchase-create.controller';
import { PurchaseUpdateController } from '@/Infrastructure/Controller/V1/Purchase/purchase-update.controller';
import { PurchaseDeleteController } from '@/Infrastructure/Controller/V1/Purchase/purchase-delete.controller';
import { SequenceSimulateController } from '@/Infrastructure/Controller/V1/Sequence/sequence-simulate.controller';
import { CustomerListController } from '@/Infrastructure/Controller/V1/Customer/customer-list.controller';
import { CustomerReadController } from '@/Infrastructure/Controller/V1/Customer/customer-read.controller';
import { CustomerCreateController } from '@/Infrastructure/Controller/V1/Customer/customer-create.controller';
import { CustomerUpdateController } from '@/Infrastructure/Controller/V1/Customer/customer-update.controller';
import { CustomerDeleteController } from '@/Infrastructure/Controller/V1/Customer/customer-delete.controller';
import { SaleListController } from '@/Infrastructure/Controller/V1/Sale/sale-list.controller';
import { SaleReadController } from '@/Infrastructure/Controller/V1/Sale/sale-read.controller';
import { SaleCreateController } from '@/Infrastructure/Controller/V1/Sale/sale-create.controller';
import { BorrowListController } from '@/Infrastructure/Controller/V1/Borrow/borrow-list.controller';
import { BorrowReadController } from '@/Infrastructure/Controller/V1/Borrow/borrow-read.controller';
import { BorrowCreateController } from '@/Infrastructure/Controller/V1/Borrow/borrow-create.controller';
import { BorrowCheckinController } from '@/Infrastructure/Controller/V1/Borrow/borrow-checkin.controller';
import { BorrowManualPenaltyController } from '@/Infrastructure/Controller/V1/Borrow/borrow-manual-penalty.controller';

@Module({
  imports: [
    ConfigModule.forRoot({
      load: [config],
    }),
    MongooseModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: (config: ConfigService<Configuration>) => ({
        uri: (config.get('database') as Database).dsn,
      }),
      inject: [ConfigService],
    }),
    // Schemas
    MongooseModule.forFeature([
      { name: 'Author', schema: AuthorSchema },
      { name: 'Editorial', schema: EditorialSchema },
      { name: 'Book', schema: BookSchema },
      { name: 'Provider', schema: ProviderSchema },
      { name: 'Purchase', schema: PurchaseSchema },
      { name: 'PurchaseLine', schema: PurchaseLineSchema },
      { name: 'SequenceNumber', schema: SequenceNumberSchema },
      { name: 'Customer', schema: CustomerSchema },
      { name: 'Sale', schema: SaleSchema },
      { name: 'SaleLine', schema: SaleLineSchema },
      { name: 'Borrow', schema: BorrowSchema },
      { name: 'BorrowLine', schema: BorrowLineSchema },
    ]),
    // EventEmitter
    EventEmitterModule.forRoot({ wildcard: true }),
    // RabbitMQModule,
    ClientsModule.registerAsync([
      {
        imports: [ConfigModule],
        name: 'RABBITMQ_SERVICE',
        useFactory: (configService: ConfigService<Configuration>) => {
          const config = configService.get<TransportConfig>('transport')!;
          return {
            transport: Transport.RMQ,
            options: {
              urls: [config.dsn],
              queue: config.queue,
              wildcards: true,
              exchange: config.exchange,
              queueOptions: {
                durable: true,
              },
            },
          };
        },
        inject: [ConfigService],
      },
    ]),
  ],
  controllers: [
    // Event Handlers
    LibraryEventHandler,
    // Common Controllers
    DefaultController,
    UserLoginController,
    UserLogoutController,
    // V1 Controllers
    AuthorListController,
    AuthorReadController,
    AuthorCreateController,
    AuthorUpdateController,
    AuthorDeleteController,
    EditorialListController,
    EditorialReadController,
    EditorialCreateController,
    EditorialUpdateController,
    EditorialDeleteController,
    BookListController,
    BookReadController,
    BookCreateController,
    BookUpdateController,
    BookDeleteController,
    BookAvailableController,
    ProviderListController,
    ProviderReadController,
    ProviderCreateController,
    ProviderUpdateController,
    ProviderDeleteController,
    PurchaseListController,
    PurchaseReadController,
    PurchaseCreateController,
    PurchaseUpdateController,
    PurchaseDeleteController,
    SequenceSimulateController,
    CustomerListController,
    CustomerReadController,
    CustomerCreateController,
    CustomerUpdateController,
    CustomerDeleteController,
    SaleListController,
    SaleReadController,
    SaleCreateController,
    BorrowListController,
    BorrowReadController,
    BorrowCreateController,
    BorrowCheckinController,
    BorrowManualPenaltyController,
  ],
  providers: [
    // Guards
    AuthGuard,
    // Services
    CustomAuthenticator,
    LibrarySerializer,
    // Domain services
    BookInspectFactory,
    // Use cases
    UserRead,
    UserLogout,
    AuthorList,
    AuthorRead,
    AuthorCreate,
    AuthorUpdate,
    AuthorDelete,
    EditorialList,
    EditorialRead,
    EditorialCreate,
    EditorialUpdate,
    EditorialDelete,
    BookList,
    BookRead,
    BookCreate,
    BookUpdate,
    BookDelete,
    BookAvailable,
    BookInventory,
    BookInventoryHandler,
    ProviderList,
    ProviderRead,
    ProviderCreate,
    ProviderUpdate,
    ProviderDelete,
    PurchaseList,
    PurchaseRead,
    PurchaseCreate,
    PurchaseUpdate,
    PurchaseDelete,
    PurchaseSupply,
    PurchaseSupplyHandler,
    SequenceSimulate,
    CustomerList,
    CustomerRead,
    CustomerCreate,
    CustomerUpdate,
    CustomerDelete,
    SaleList,
    SaleRead,
    SaleCreate,
    SaleConsume,
    SaleConsumeHandler,
    BorrowList,
    BorrowRead,
    BorrowCreate,
    BorrowCheckin,
    BorrowPenalty,
    BorrowPenaltyHandler,
    // Bus
    { provide: DomainBus, useClass: LibraryDomainBus },
    // Repositories
    { provide: UserRepository, useClass: SessionUserRepository },
    { provide: AuthorRepository, useClass: MongoAuthorRepository },
    { provide: EditorialRepository, useClass: MongoEditorialRepository },
    { provide: BookRepository, useClass: MongoBookRepository },
    { provide: ProviderRepository, useClass: MongoProviderRepository },
    { provide: PurchaseRepository, useClass: MongoPurchaseRepository },
    { provide: PurchaseLineRepository, useClass: MongoPurchaseLineRepository },
    {
      provide: SequenceNumberRepository,
      useClass: MongoSequenceNumberRepository,
    },
    { provide: CustomerRepository, useClass: MongoCustomerRepository },
    { provide: SaleRepository, useClass: MongoSaleRepository },
    { provide: SaleLineRepository, useClass: MongoSaleLineRepository },
    { provide: BorrowRepository, useClass: MongoBorrowRepository },
    { provide: BorrowLineRepository, useClass: MongoBorrowLineRepository },
    // Interceptors
    { provide: APP_FILTER, useClass: HttpExceptionFilter },
    // Logger
    { provide: 'LOGGER', useValue: new Logger('Library') },
  ],
})
export class AppModule {
  configure(consumer: MiddlewareConsumer): any {
    // Initialize store.
    const mongoStore = MongoStore.create({
      mongoUrl: config().database.dsn,
      collectionName: 'sessions',
    });

    consumer
      .apply(
        session({
          store: mongoStore,
          resave: false,
          saveUninitialized: false,
          secret: 'sup3rs3cr3t',
          cookie: {
            signed: false,
            sameSite: 'lax',
            httpOnly: true,
            secure: true,
            maxAge: 14_400_000, // 2 hours
          },
        }),
      )
      .forRoutes('*');
  }
}
