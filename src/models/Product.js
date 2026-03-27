module.exports = (sequelize, DataTypes) => {
    const Product = sequelize.define('Product', {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true,
            allowNull: false
        },
        enabled: {
            type: DataTypes.BOOLEAN,
            defaultValue: false
        },
        name: {
            type: DataTypes.STRING,
            allowNull: false
        },
        slug: {
            type: DataTypes.STRING,
            allowNull: false
        },
        // Seção 1 Requisito 3 
        useInMenu: {
            type: DataTypes.BOOLEAN,
            defaultValue: false,
            field: 'use_in_menu'
        },
        stock: {
            type: DataTypes.INTEGER,
            defaultValue: 0
        },
        description: {
            type: DataTypes.STRING,
            allowNull: true
        },
        price: {
            type: DataTypes.FLOAT,
            allowNull: false
        },
        
        priceWithDiscount: {
            type: DataTypes.FLOAT,
            allowNull: false, 
            field: 'price_with_discount'
        }
    }, {
        tableName: 'products',
        underscored: true,     
        timestamps: true      
    });

    Product.associate = (models) => {
        // Relacionamento Muitos-para-Muitos com Categorias (Seção 01, Req 06)
        Product.belongsToMany(models.Category, {
            through: 'product_categories',
            foreignKey: 'product_id',
            otherKey: 'category_id',
            as: 'categories'
        });

        // Relacionamento Um-para-Muitos com Imagens (Seção 01, Req 04)
        Product.hasMany(models.ProductImage, {
            foreignKey: 'product_id',
            as: 'images'
        });

        // Relacionamento Um-para-Muitos com Opções (Seção 01, Req 05)
        Product.hasMany(models.ProductOption, {
            foreignKey: 'product_id',
            as: 'options'
        });
    };

    return Product;
};