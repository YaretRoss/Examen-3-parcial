import  type { Request, Response } from "express";
import { Product } from "../models/index.ts";
import Cupons from "../models/Cupons.ts";

export class CuponController {
    public async postCupon(req: Request, res: Response) {
        try{
            const id = Number(req.params.name);
            const name = String(req.params.name);
            const discountPercentage = Number(req.params.name);
            const code = Number(); /*No recuerdo como hacerlo aleatorio*/
            const isUsed = Boolean(false);
            const cupon = await Cupons.create({id,name, discountPercentage, code,isUsed});
            
            if(Number.isNaN(discountPercentage)) {
                res.status(400).json({ message: "discount must be a number" });
                return;
            }
            if(!discountPercentage || !name){
                res.status(400).json({ message: "Null elements" });
                return;
            }
            res.status(201).json({ message: 'Cupon created'});

        }catch(error){
            res.status(500).json({message: "internal server error"})
        }
    }

    public async getCupon(req: Request, res: Response) {
        try {
            const isUsed = Boolean(req.params.isUsed) 
            const cupon = await Cupons.findByPk(!isUsed);
        
            res.status(200).json(cupon);
        } catch (error) {
        res.status(500).json({ message: "internal server error" });
        }
    }

}