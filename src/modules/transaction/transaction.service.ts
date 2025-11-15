import { Injectable } from '@nestjs/common';
import { DatabaseService } from '../database/database.service';
import type { PaginationQueryType, PaginatedResult } from 'src/types/util.types';
import type { UserTransaction } from 'generated/prisma';

@Injectable()
export class TransactionService {
  constructor(private readonly prismaService: DatabaseService) {}

async findMyTransactions(
  userId: bigint,
  query: PaginationQueryType,
): Promise<PaginatedResult<UserTransaction>> {
  const page = query.page ?? 1;
  const limit = query.limit ?? 10;

  const skip = (page - 1) * limit;

  const [items, total] = await this.prismaService.$transaction([
    this.prismaService.userTransaction.findMany({
      where: { userId },
      orderBy: { id: 'desc' },
      skip,
      take: limit,
    }),
    this.prismaService.userTransaction.count({
      where: { userId },
    }),
  ]);

  return {
    data: items,
    meta: {
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    },
  };
}

}
