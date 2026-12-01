import { Controller, DefaultValuePipe, Get, Param, ParseIntPipe, Query } from "@nestjs/common";
import { MakawenatService } from "./makawenat.service.js";

@Controller("api/makawenat")
export class MakawenatController{
    constructor(
        private readonly makawenatService:MakawenatService
    ){}

    @Get("/all-makawenat")
    getAllMakawenat(
         @Query('page', new DefaultValuePipe(1), ParseIntPipe) page: number,
            @Query('limit', new DefaultValuePipe(8), ParseIntPipe) limit: number,
            @Query('search') search?: string,
    ){
        return this.makawenatService.getAllMakawenatForPagination(page,limit,search)
        
    }

    //get makawenat by id
    @Get("makawen/:makawenId")
    getMakawenatById(
        @Param('makawenId', ParseIntPipe) makawenId: number,
    ){
        return this.makawenatService.getMakawenatById(makawenId)
    }
}