#!/usr/bin/env -S node
import endContract from '../../snapshots/aaa8d8669a626800d9db57d0cb198072941b78e832725caa2cd6d3915cc24e1a/contract.json' with { type: 'json' };
import { Migration, MigrationCLI, col, fn, primaryKey } from '@prisma/orm-postgres/migration';
export default class M extends Migration {
    endContractJson = endContract;
    get operations() {
        return [
            this.createSchema({ schema: 'public' }),
            this.createTable({
                schema: 'public',
                table: 'Chat',
                columns: [
                    col('createdAt', 'timestamptz', {
                        notNull: true,
                        default: fn('now()'),
                        codecRef: { codecId: 'pg/timestamptz-temporal@1' },
                    }),
                    col('id', 'SERIAL', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
                    col('message', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
                    col('roomId', 'int4', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
                    col('userId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
                ],
                constraints: [primaryKey(['id'])],
            }),
            this.createTable({
                schema: 'public',
                table: 'Room',
                columns: [
                    col('adminId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
                    col('createdAt', 'timestamptz', {
                        notNull: true,
                        default: fn('now()'),
                        codecRef: { codecId: 'pg/timestamptz-temporal@1' },
                    }),
                    col('id', 'SERIAL', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
                    col('name', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
                    col('slug', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
                ],
                constraints: [primaryKey(['id'])],
            }),
            this.createTable({
                schema: 'public',
                table: 'User',
                columns: [
                    col('createdAt', 'timestamptz', {
                        notNull: true,
                        default: fn('now()'),
                        codecRef: { codecId: 'pg/timestamptz-temporal@1' },
                    }),
                    col('email', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
                    col('id', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
                    col('name', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
                    col('password', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
                    col('username', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
                ],
                constraints: [primaryKey(['id'])],
            }),
            this.addUnique({
                schema: 'public',
                table: 'Room',
                constraint: 'Room_slug_key',
                columns: ['slug'],
            }),
            this.addUnique({
                schema: 'public',
                table: 'User',
                constraint: 'User_id_key',
                columns: ['id'],
            }),
            this.addUnique({
                schema: 'public',
                table: 'User',
                constraint: 'User_email_key',
                columns: ['email'],
            }),
            this.createIndex({
                schema: 'public',
                table: 'Chat',
                index: 'Chat_roomId_idx_fe51d647',
                columns: ['roomId'],
            }),
            this.createIndex({
                schema: 'public',
                table: 'Chat',
                index: 'Chat_userId_idx_a489d58a',
                columns: ['userId'],
            }),
            this.createIndex({
                schema: 'public',
                table: 'Room',
                index: 'Room_adminId_idx_530179db',
                columns: ['adminId'],
            }),
            this.addForeignKey({
                schema: 'public',
                table: 'Chat',
                foreignKey: {
                    name: 'Chat_userId_fkey',
                    columns: ['userId'],
                    references: { schema: 'public', table: 'User', columns: ['id'] },
                },
            }),
            this.addForeignKey({
                schema: 'public',
                table: 'Chat',
                foreignKey: {
                    name: 'Chat_roomId_fkey',
                    columns: ['roomId'],
                    references: { schema: 'public', table: 'Room', columns: ['id'] },
                },
            }),
            this.addForeignKey({
                schema: 'public',
                table: 'Room',
                foreignKey: {
                    name: 'Room_adminId_fkey',
                    columns: ['adminId'],
                    references: { schema: 'public', table: 'User', columns: ['id'] },
                },
            }),
        ];
    }
}
MigrationCLI.run(import.meta.url, M);
