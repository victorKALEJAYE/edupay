"use client";

import {
  createContext, useContext, useState, useEffect, ReactNode,
} from "react";
import { parents, schools } from "./data";
import type { AuthUser, UserRole } from "@/types";

interface AuthContextType {
  user: AuthUser | null;
  selectedSchoolId: string | null;
  selectSchool: (schoolId: string) => void;
  login: (role: UserRole, identifier?: string, password?: string) => Promise<boolean>;
  logout: () => void;
  isAuthenticated: boolean;
  isAdmin: boolean;
  isParent: boolean;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  selectedSchoolId: null,
  selectSchool: () => {},
  login: async () => false,
  logout: () => {},
  isAuthenticated: false,
  isAdmin: false,
  isParent: false,
});

// Demo credentials
const DEMO_PARENT_ID    = "SCH/2024/001";
const DEMO_PARENT_PW    = "parent123";
const DEMO_ADMIN_EMAIL  = "admin@school.ng";
const DEMO_ADMIN_PW     = "admin123";

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user,             setUser]            = useState<AuthUser | null>(null);
  const [selectedSchoolId, setSelectedSchoolId] = useState<string | null>(null);

  // Persist school selection in sessionStorage
  useEffect(() => {
    const saved = sessionStorage.getItem("ep_school");
    if (saved) setSelectedSchoolId(saved);
  }, []);

  const selectSchool = (schoolId: string) => {
    setSelectedSchoolId(schoolId);
    sessionStorage.setItem("ep_school", schoolId);
  };

  const login = async (
    role: UserRole,
    identifier = "",
    password = ""
  ): Promise<boolean> => {
    await new Promise((r) => setTimeout(r, 700)); // simulate network

    if (role === "admin") {
      if (identifier !== DEMO_ADMIN_EMAIL || password !== DEMO_ADMIN_PW) return false;
      const school = schools.find((s) => s.id === (selectedSchoolId ?? "SCH-NG-0001"));
      setUser({
        id: "admin1",
        name: "Admin User",
        role: "admin",
        schoolId: school?.id,
        schoolName: school?.name,
      });
      return true;
    }

    // Parent / student login
    if (identifier !== DEMO_PARENT_ID || password !== DEMO_PARENT_PW) return false;
    const parent = parents.find((p) => p.id === "p1");
    if (!parent) return false;

    const school = schools.find((s) => s.id === (selectedSchoolId ?? parent.schoolId));
    setUser({
      id: parent.id,
      name: `${parent.firstName} ${parent.lastName}`,
      role: "parent",
      schoolId: school?.id,
      schoolName: school?.name,
      studentIds: parent.studentIds,
    });
    return true;
  };

  const logout = () => {
    setUser(null);
    sessionStorage.removeItem("ep_school");
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        selectedSchoolId,
        selectSchool,
        login,
        logout,
        isAuthenticated: !!user,
        isAdmin: user?.role === "admin",
        isParent: user?.role === "parent" || user?.role === "student",
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
