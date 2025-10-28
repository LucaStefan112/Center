import React, { createContext, useContext, useEffect, useState } from "react";

import { CustomApiCaller } from "@/utils/apiClient";
import { User, UserOrganizationAssociation, UserType } from "@/services/user";
import { Organization } from "@/services/organization";

export const UserContext = createContext<
  [User | null, React.Dispatch<React.SetStateAction<User | null>>]
>([null, () => {}]);
export const OrganizationContext = createContext<
  [
    Organization | null,
    React.Dispatch<React.SetStateAction<Organization | null>>,
  ]
>([null, () => {}]);
export const UserTypeContext = createContext<
  [UserType | null, React.Dispatch<React.SetStateAction<UserType | null>>]
>([null, () => {}]);
export const LoadingContext = createContext<
  [boolean, React.Dispatch<React.SetStateAction<boolean>>]
>([false, () => {}]);
export const AccessTokenContext = createContext<
  [string | null, React.Dispatch<React.SetStateAction<string | null>>]
>([null, () => {}]);

export const useUser = () => useContext(UserContext);
export const useOrganization = () => useContext(OrganizationContext);
export const useUserType = () => useContext(UserTypeContext);
export const useLoading = () => useContext(LoadingContext);
export const useAccessToken = () => useContext(AccessTokenContext);

export function GlobalStateProvider({ children }: any) {
  const [user, setUser] = useState<User | null>(null);
  const [organization, setOrganization] = useState<Organization | null>(null);
  const [userType, setUserType] = useState<UserType | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [accessToken, setAccessToken] = useState<string | null>(null);

  // Set the access token in the API client whenever it changes
  useEffect(() => {
    CustomApiCaller.setAccessToken(accessToken);
  }, [accessToken]);

  // After the user is set, update the selected organization
  useEffect(() => {
    if (user && user.organizationAssociations.length > 0) {
      // Check if the last selected organization is stored in localStorage
      const lastSelectedOrgId = localStorage.getItem("selectedOrganizationId");
      const selectedOrganization = user.organizationAssociations
        .map(
          (association: UserOrganizationAssociation) =>
            association.organization,
        )
        .find((org?: Organization) => org.id === lastSelectedOrgId);

      if (selectedOrganization) {
        setOrganization(selectedOrganization);
      } else {
        // If no last selected organization, default to the first one
        setOrganization(user.organizationAssociations[0].organization);
      }
    } else {
      setOrganization(null);
    }
  }, [user]);

  // Set the user type based on the organization and user associations
  useEffect(() => {
    if (user && organization) {
      const userAssociation = user.organizationAssociations.find(
        (assoc) => assoc.organization.id === organization.id,
      );

      setUserType(userAssociation ? userAssociation.type : null);
    } else {
      setUserType(null);
    }
  }, [user, organization]);

  // Whenever the organization changes, update the localStorage
  useEffect(() => {
    if (organization) {
      localStorage.setItem("selectedOrganizationId", organization.id);
    }
  }, [organization]);

  return (
    <UserContext.Provider value={[user, setUser]}>
      <OrganizationContext.Provider value={[organization, setOrganization]}>
        <UserTypeContext.Provider value={[userType, setUserType]}>
          <LoadingContext.Provider value={[loading, setLoading]}>
            <AccessTokenContext.Provider value={[accessToken, setAccessToken]}>
              {children}
            </AccessTokenContext.Provider>
          </LoadingContext.Provider>
        </UserTypeContext.Provider>
      </OrganizationContext.Provider>
    </UserContext.Provider>
  );
}
