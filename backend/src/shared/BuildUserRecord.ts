import { authToken } from "@/envConfig";
import { allowedRoles } from "@/interfaces/IAuth";
import { Signin, SigninDto } from "@/interfaces/ISignIn";
import { createJwt } from "@/utils/creatorJwt";
import { encryptPassword } from "@/utils/hashPassword";
import { v4 as generatorID } from "uuid";

/** User record constructor. */
export const buildUserRecord = ({
  email,
  password,
  name,
  country,
  phone,
  user_role,
  server,
}: SigninDto): Signin => {
  const { [user_role]: role_permissions } = allowedRoles;
  return {
    id: generatorID(),
    email,
    password: encryptPassword(password),
    name,
    country,
    phone,
    user_role,
    role_permissions,
    status: false,
    token: createJwt(email, authToken.token).token,
    server,
  };
};
