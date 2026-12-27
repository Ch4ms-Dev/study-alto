CREATE TABLE attachment_chunks (
  owner TEXT NOT NULL, filename TEXT NOT NULL, version TEXT NOT NULL,
  part INTEGER NOT NULL, content TEXT NOT NULL, bytes INTEGER NOT NULL,
  created INTEGER NOT NULL, live INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (owner,filename,version,part)
);
--> statement-breakpoint
CREATE INDEX attachment_sizes ON attachment_chunks(owner,bytes);
--> statement-breakpoint
CREATE INDEX attachment_staging ON attachment_chunks(live,created);
