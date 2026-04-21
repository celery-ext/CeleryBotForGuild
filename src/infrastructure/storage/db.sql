CREATE TABLE guilds(
    guild_id TEXT PRIMARY KEY,
    guild_name varchar NOT NULL,
    logs_channel_id TEXT NOT NULL,
    joined_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE commands(
    command_name TEXT PRIMARY KEY,
    enabled BOOLEAN NOT NULL
);

CREATE TABLE guild_settings(
    guild_id TEXT,
    command_name TEXT NOT NULL,
    enabled BOOLEAN NOT NULL,

    PRIMARY KEY (guild_id, command_name),
    FOREIGN KEY (guild_id) REFERENCES guilds(guild_id),
    FOREIGN KEY (command_name) REFERENCES commands(command_name)
);

CREATE TABLE guild_admins(
    guild_id TEXT,
    user_id TEXT NOT NULL,
    PRIMARY KEY (guild_id, user_id),
    FOREIGN KEY (guild_id) REFERENCES guilds(guild_id)
);