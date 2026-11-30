import { Module } from "@nestjs/common";
import { MakawenatService } from "./makawenat.service.js";
import { MakawenatController } from "./makawenat.controller.js";

@Module({
    imports:[],
    exports:[],
    controllers:[MakawenatController],
    providers:[MakawenatService]
})
export class MakawentModle{

}