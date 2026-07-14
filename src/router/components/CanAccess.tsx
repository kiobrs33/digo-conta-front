// import type { ReactNode } from "react";
// import { useAppSelector } from "../../store/hooks"; // ajusta según tu estructura

// interface CanAccessProps {
//   allowedRoles: string[];
//   children: ReactNode;
// }

// export const CanAccess = ({ allowedRoles, children }: CanAccessProps) => {
//   const { user } = useAppSelector((state) => state.auth);

//   if (!user || !allowedRoles.includes(user.rol)) {
//     return null;
//   }

//   return <>{children}</>;
// };
