import { Injectable } from '@nestjs/common';
import { CreateBookmarkDto, EditBookmarkDto } from './dto';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class BookmarkService {
    constructor(private prisma: PrismaService) {

    }

    async getBookmarks(userId: number) {
        try {
            return await this.prisma.bookmark.findMany({
                where: {
                    userId
                }
            });
        } catch (error) {
            throw error;
        }
    }


    async getBookmarkById(userId: number, bookmarkId: number) {
        try {
            return await this.prisma.bookmark.findUnique({
                where: {
                    id: bookmarkId,
                    userId
                }
            });
        } catch (error) {
            throw error;
        }
    }


    async createBookmark(userId: number, dto: CreateBookmarkDto){
        try {
            return await this.prisma.bookmark.create({
                data: {
                    userId,
                    ...dto
                }
            });
        } catch (error) {
            throw error;
        }
    }
    


    async editBookmark(userId: number, bookmarkId: number, dto: EditBookmarkDto) {
        try {
            return await this.prisma.bookmark.update({
                where: {
                    id: bookmarkId,
                    userId
                },
                data: {
                    ...dto
                }
            });
        } catch (error) {
            throw error;
        }
    }


    async deleteBookmark(userId: number, bookmarkId: number) {
        try {
            return await this.prisma.bookmark.delete({
                where: {
                    id: bookmarkId,
                    userId
                }
            });
        } catch (error) {
            throw error;
        }
    }
}
