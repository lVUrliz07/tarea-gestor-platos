"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdatePlatoDto = void 0;
const mapped_types_1 = require("@nestjs/mapped-types");
const create_plato_dto_1 = require("./create-plato.dto");
class UpdatePlatoDto extends (0, mapped_types_1.PartialType)(create_plato_dto_1.CreatePlatoDto) {
}
exports.UpdatePlatoDto = UpdatePlatoDto;
//# sourceMappingURL=update-plato.dto.js.map