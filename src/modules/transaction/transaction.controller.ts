import {
  Controller,
  Get,
  Req,
  Query,
  UseGuards,
} from '@nestjs/common';
import { TransactionService } from './transaction.service';
import { AuthGuard } from '../auth/guards/auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from 'src/decorators/roles.decorator';
import { ZodValidationPipe } from 'src/pipes/zod-validation.pipe';
import { paginationSchema } from 'src/utils/api.util';
import type {
  PaginatedResult,
  PaginationQueryType,
} from 'src/types/util.types';
import type { UserTransaction } from 'generated/prisma';

@UseGuards(AuthGuard, RolesGuard)
@Controller('transaction')
export class TransactionController {
  constructor(private readonly transactionService: TransactionService) {}

  // GET /api/transaction/my
  @Get('my')
  @Roles(['CUSTOMER'])
  getMyTransactions(
    @Req() request: Express.Request,
    @Query(new ZodValidationPipe(paginationSchema))
    query: PaginationQueryType,
  ): Promise<PaginatedResult<UserTransaction>> {
    return this.transactionService.findMyTransactions(
      BigInt(request.user!.id),
      query,
    );
  }
}
