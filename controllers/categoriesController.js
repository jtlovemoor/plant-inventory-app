import db from "../db/queries.js";

const plantCategoriesGet = async (req, res) => {
  const categories = await db.getAllCategories();

  res.render("index", {
    title: "Categories",
    categories,
  });
};

export default {
  plantCategoriesGet,
};
