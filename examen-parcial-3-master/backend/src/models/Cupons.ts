import { Model, DataTypes } from "sequelize";
import sequelizeConnection from "../conf/sequelize.connection.ts";

const sequelize = sequelizeConnection.getSequelize();

interface ICupons extends Model{
    id : number,
    name : string,
    code : string,
    discountPercentage : number,
    isUsed: boolean
}

const Cupons = sequelize.define<ICupons>(
    "Cupons",
    {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true,
        },
        name: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        code: {
            type: DataTypes.STRING,
            allowNull: false,
            unique: true,

        },
        dicountPercentage: {
            type: DataTypes.INTEGER,
             allowNull: false,

        },
        isUsed: {
            type: DataTypes.BOOLEAN,
            defaultValue: false,
        }
    }, {timestamps: true});

    export default Cupons;