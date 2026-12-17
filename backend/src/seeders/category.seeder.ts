import { Injectable, OnModuleInit } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Category } from "../category/entities/category.entity";
import { Repository } from "typeorm";


@Injectable()
export class CategorySeeder implements OnModuleInit{
    constructor(
        @InjectRepository(Category)
        private readonly categRepo: Repository<Category>,
    ) {}

    async onModuleInit() {
        await this.seed();
    }

    async seed() {
        const categories = [
            { categoryTitle: 'Tools' },
            { categoryTitle: 'Music' },
            { categoryTitle: 'Desktop' },
            { categoryTitle: 'Laptop' },
            { categoryTitle: 'Clothes' },
            { categoryTitle: 'Footwear' },
        ];

        await this.categRepo.upsert(
            categories,
            ['categoryTitle']
        );

        console.log("Categories seeded");
    }
}