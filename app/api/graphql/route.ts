import { ApolloServer } from "@apollo/server";
import { startServerAndCreateNextHandler } from "@as-integrations/next";
import { connectDB } from "@/lib/mongodb";
import Appointment from "@/models/Appointment";

const typeDefs = `#graphql
  type Appointment {
    id: ID!
    name: String
    age: Int
    gender: String
    phone: String
    email: String
    doctor: String
    date: String
    time: String
    symptoms: String
    status: String
  }

  type Query {
    appointments: [Appointment]
  }

  type Mutation {
    createAppointment(
      name: String!
      age: Int!
      gender: String!
      phone: String!
      email: String!
      doctor: String!
      date: String!
      time: String!
      symptoms: String!
    ): Appointment

    deleteAppointment(id: ID!): Boolean
  }
`;

const resolvers = {
  Query: {
    appointments: async () => {
      await connectDB();
      return await Appointment.find().sort({ createdAt: -1 });
    },
  },

  Mutation: {
    createAppointment: async (_: unknown, args: any) => {
      await connectDB();
      return await Appointment.create(args);
    },

    deleteAppointment: async (_: unknown, { id }: { id: string }) => {
      await connectDB();
      await Appointment.findByIdAndDelete(id);
      return true;
    },
  },
};

const server = new ApolloServer({
  typeDefs,
  resolvers,
});

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const handler = startServerAndCreateNextHandler(server) as any;

export const GET = handler;
export const POST = handler;