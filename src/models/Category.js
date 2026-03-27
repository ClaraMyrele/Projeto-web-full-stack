module.exports = (sequelize, DataTypes) => {
    const Category = sequelize.define('Category', {
        name: {
            type: DataTypes.STRING,
            allowNull: false
        },
        slug: {
            type: DataTypes.STRING,
            allowNull: false
        },
        use_in_menu: {
            type: DataTypes.BOOLEAN,
            defaultValue: false
        }
    }, {
        tableName: 'categories',
        underscored: true,
        timestamps: true
    });

    Category.associate = (models) => {
        Category.belongsToMany(models.Product, {
            through: 'product_categories',
            foreignKey: 'category_id',
            otherKey: 'product_id',
            as: 'products'
        });
    };

    return Category;
};