import { PostgresConnectionOptions } from "typeorm/driver/postgres/PostgresConnectionOptions";
import { TagEntity } from './tag/tag.entity'
import { CreateTags1745418804805 } from "@app/migrations/1745418804805-CreateTags";
import { UserEntity } from "./user/user.entity";
import { CreateUsers1745494359517 } from "./migrations/1745494359517-CreateUsers";
import { AddUsernameToUsers1745583705790 } from "./migrations/1745583705790-AddUsernameToUsers";

import { ArticleEntity } from "./article/article.entity";

const config: PostgresConnectionOptions = {
    type: "postgres",
    host: 'localhost',
    port: 5432,
    username: 'realworld_user',
    password: '123',
    database: 'realworld_db',
    //entities: [__dirname + '/**/*.entity{.ts,.js}'],
    entities: [TagEntity, UserEntity, ArticleEntity],
    //__dirname + "/**/*.entity{.ts,.js}"
    synchronize: false,
    migrations: [CreateTags1745418804805, CreateUsers1745494359517, AddUsernameToUsers1745583705790]
    //migrations: [__dirname + '/migrations/**/*{.ts,.js}'],    
}

export default config;