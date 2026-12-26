import { prisma } from "@/connectBD";
// signup_player_ref:{select:{Signup_users_ref:{select:{server:}}}}
(async () => {
  await prisma.signup_users.findMany()
  // await prisma.team.findMany({
  //   where: { server: "MASTER" },
  //   orderBy: {
  //     id: "asc",
  //   },
  //   select: {
  //     id: true,
  //     name_tactic: true,
  //     team_players: {
  //       select: {
  //         id: true,
  //         leader: true,
  //         id_team: true,
  //         signup_player_ref: true,
  //       },
  //       orderBy: {
  //         leader: "desc",
  //       },
  //     },
  //   },
  // });
})();
