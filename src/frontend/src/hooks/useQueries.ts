import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import type { UserProfile, DiaristaProfile, ServiceType } from '../backend';
import { Principal } from '@dfinity/principal';

export function useGetCallerUserProfile() {
  const { actor, isFetching: actorFetching } = useActor();

  const query = useQuery<UserProfile | null>({
    queryKey: ['currentUserProfile'],
    queryFn: async () => {
      if (!actor) throw new Error('Actor not available');
      return actor.getCallerUserProfile();
    },
    enabled: !!actor && !actorFetching,
    retry: false,
  });

  return {
    ...query,
    isLoading: actorFetching || query.isLoading,
    isFetched: !!actor && query.isFetched,
  };
}

export function useSaveCallerUserProfile() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (profile: UserProfile) => {
      if (!actor) throw new Error('Actor not available');
      return actor.saveCallerUserProfile(profile);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['currentUserProfile'] });
    },
  });
}

export function useGetAllDiaristas() {
  const { actor, isFetching } = useActor();

  return useQuery<DiaristaProfile[]>({
    queryKey: ['diaristas'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllDiaristas();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetDiaristaById(id: string) {
  const { actor, isFetching } = useActor();

  return useQuery<DiaristaProfile | null>({
    queryKey: ['diarista', id],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getDiaristaById(Principal.fromText(id));
    },
    enabled: !!actor && !isFetching && !!id,
  });
}

export function useGetDiaristasByService(service: ServiceType) {
  const { actor, isFetching } = useActor();

  return useQuery<DiaristaProfile[]>({
    queryKey: ['diaristas', 'service', service],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getDiaristasByService(service);
    },
    enabled: !!actor && !isFetching,
  });
}

export function useRegisterDiarista() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (profile: DiaristaProfile) => {
      if (!actor) throw new Error('Actor not available');
      return actor.registerDiarista(profile);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['diaristas'] });
    },
  });
}

export function useIsUserBlocked(by: string, check: string) {
  const { actor, isFetching } = useActor();

  return useQuery<boolean>({
    queryKey: ['blocked', by, check],
    queryFn: async () => {
      if (!actor) return false;
      return actor.isUserBlocked(Principal.fromText(by), Principal.fromText(check));
    },
    enabled: !!actor && !isFetching && !!by && !!check,
  });
}

export function useToggleBlockStatus() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (other: string) => {
      if (!actor) throw new Error('Actor not available');
      return actor.toggleBlockStatus(Principal.fromText(other));
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['blocked'] });
    },
  });
}

export function useIsCallerAdmin() {
  const { actor, isFetching } = useActor();

  return useQuery<boolean>({
    queryKey: ['isAdmin'],
    queryFn: async () => {
      if (!actor) return false;
      return actor.isCallerAdmin();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAdminGetAllUserProfiles() {
  const { actor, isFetching } = useActor();

  return useQuery<[Principal, UserProfile][]>({
    queryKey: ['admin', 'users'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.adminGetAllUserProfiles();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAdminGetAllDiaristas() {
  const { actor, isFetching } = useActor();

  return useQuery<[Principal, DiaristaProfile][]>({
    queryKey: ['admin', 'diaristas'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.adminGetAllDiaristas();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAdminDeleteUserProfile() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: string) => {
      if (!actor) throw new Error('Actor not available');
      return actor.adminDeleteUserProfile(Principal.fromText(id));
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin', 'users'] });
    },
  });
}

export function useAdminDeleteDiarista() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: string) => {
      if (!actor) throw new Error('Actor not available');
      return actor.adminDeleteDiarista(Principal.fromText(id));
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin', 'diaristas'] });
      queryClient.invalidateQueries({ queryKey: ['diaristas'] });
    },
  });
}
