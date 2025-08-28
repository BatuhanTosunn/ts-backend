import { Role } from "src/common/enum/role.enum";

export type CurrentUser = {
    id: number;
    role: Role;
}