import { Module } from '@nestjs/common';
import { ArticleController } from './articles.controller';
import { ArticleService } from './articles.service';
import { ArticleRepository } from '../../infrastructure/database/mongodb/repositories/article.repository';
import { MongoDbModule } from '../../infrastructure/database/mongodb/mongodb.module';
import { RedisClientProvider } from '../../config/redis.config';
import { RateLimitGuard } from './guards/rate-limit.guard';

@Module({
  imports: [MongoDbModule],
  controllers: [ArticleController],
  providers: [ArticleService, ArticleRepository, RateLimitGuard, RedisClientProvider],
  exports: [ArticleService],
})
export class ArticlesModule {}
