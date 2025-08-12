import { NextAuthOptions } from "next-auth";
import  CredentialsProvider  from "next-auth/providers/credentials";
import GitHubProvider from "next-auth/providers/github";


export const options: NextAuthOptions = {
    providers: [
            GitHubProvider({
                clientId: process.env.GITHUB_ID as string,
                clientSecret: process.env.GITHUB_SECRET as string,
            }),

            CredentialsProvider({
                name: "Credentials",

                credentials: {
                    username: { label: "Username", type: "text", placeholder: "Enter your username" },
                    password: { label: "Password", type: "password", placeholder: "Enter your password" },

                },

                async authorize(credentials) {
                    // this is where you need to retrieve user data 
                    // To verify with credentials
                    // You need to provide your own logic here that takes the credentials
                    // submitted and returns either a object representing a user or value
                    // that is false/null if the credentials are invalid.
                    // e.g. return { id: 1, name: 'J Smith', email: 'jsmith@example.com' }
                    // You can also use the `req` object to obtain additional parameters
                    const user = { id: "1", name: "J Smith", password: "nextauth" };

                    if (credentials?.username === user.name && credentials?.password === user.password) {
                        return user;
                    } else {
                        return null;
                    }
                }
            })
    ]
}