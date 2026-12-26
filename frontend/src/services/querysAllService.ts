import { useFetchHandler } from '@/composables/useFetchHandler';
import { IUserAccount } from '@/interfaces/Auth';
import { IGetAllPlayers, PlayerSignup } from '@/interfaces/Players';
import { Servers } from '@/interfaces/Servers';
import { IGetAllTeams } from '@/interfaces/Team';
import { useAdminStore } from '@/stores/Adms-store';
import { useServersStore } from '@/stores/Servers-store';
import { useTeamStore } from '@/stores/Team-store';
import { usePlayersStore } from '@/stores/Players-store';

export const querysAllService = () => {
  const adminStore = useAdminStore();
  const playersStore = usePlayersStore();
  const serversStore = useServersStore();
  const teamStore = useTeamStore();

  const getAllAdms = async (): Promise<void> => {
    const { data } = await useFetchHandler<IUserAccount[] | null, string>({
      useCache: false,
    })({
      pathName: 'admin',
      pathValue: 'allAdms',
      body: 'MASTER',
    });
    adminStore.$patch((state) => {
      state.allAdms = data.value;
    });
  };

  const getAllPlayers = async (): Promise<void> => {
    const { data } = await useFetchHandler<IGetAllPlayers, string>({
      useCache: false,
    })({
      pathName: 'player',
      pathValue: 'allPlayers',
      body: 'MASTER',
    });
    playersStore.$patch((state) => {
      state.allPlayers = data.value ?? state.allPlayers;
    });
  };
  const getAllAttendance = async (): Promise<void> => {
    const { data } = await useFetchHandler<PlayerSignup[] | null, string>({
      useCache: false,
    })({
      pathName: 'player',
      pathValue: 'allAttendance',
      body: 'MASTER',
    });
    playersStore.$patch((state) => {
      state.allPlayersAttendance = data.value ?? state.allPlayersAttendance;
    });
  };

  const getAllServers = async (): Promise<void> => {
    const { data } = await useFetchHandler<Servers[] | null>({
      useCache: false,
    })({
      pathName: 'server',
      pathValue: 'allServers',
    });
    serversStore.$patch((state) => {
      state.allServers = data.value ?? state.allServers;
    });
  };

  const getAllTeams = async (): Promise<void> => {
    const { data } = await useFetchHandler<IGetAllTeams[] | null>({
      useCache: false,
    })({
      pathName: 'team',
      pathValue: 'allTeams',
    });
    teamStore.$patch((state) => {
      state.allTeams = data.value ?? state.allTeams;
    });
  };

  return {
    getAllAdms,
    getAllPlayers,
    getAllAttendance,
    getAllServers,
    getAllTeams,
  };
};
