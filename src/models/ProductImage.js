module.exports = (sequelize, DataTypes) => {
    const ProductImage = sequelize.define('ProductImage', {
        product_id: { 
            type: DataTypes.INTEGER, 
            allowNull: false 
        },
        enabled: { 
            type: DataTypes.BOOLEAN, 
            defaultValue: false 
        },
        path: { 
            type: DataTypes.STRING, 
            allowNull: false 
        }
    }, {
        tableName: 'product_images',
        underscored: true,
        timestamps: true
    });

    ProductImage.associate = (models) => {
        // Relacionamento: Uma imagem pertence a um Produto
        ProductImage.belongsTo(models.Product, {
            foreignKey: 'product_id',
            as: 'product'
        });
    };

    return ProductImage;
};