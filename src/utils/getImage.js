const getImage = (relativePath) => {
    try {
        const imageModule = require(`../images/${relativePath}`);
        return imageModule.default || imageModule;
    } catch (error) {
        console.warn(`Image not found: ${relativePath}`, error);
        return "";
    }
};

export default getImage;
