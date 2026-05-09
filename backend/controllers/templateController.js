const templateCatalog = require("../data/templateCatalog");

function getTemplates(req, res) {
  return res.json(templateCatalog);
}

module.exports = {
  getTemplates
};

