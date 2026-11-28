## Requirements for the project

* Node.Js 24 or plus - Verify the version:
```
node -v
```

## How to install and run the project

Install the files from GitHub
```
git clone -b <branch_name> <repository_url> .
```

Install project dependecies:
```
npm install
```

To run the project:
```
npm run dev
```


## Sequence for creating the project

Initialize the Node.Js project by generating a package.json file:
```
npm init
```

Install Express:
```
npm install express
```

Install TypeScript together with the community-maintained types for Express and Node.js as development dependencies:
```
npm install --save-dev typescript @types/express @types/node
```

Install project compiler for TypeScript:
```
npm i --save-dev ts-node
```

Create tsconfing.json file:
```
npx tsc --init
```

Install the dependece Nodemon, that will monitor for any changes and automatically restart the server.
```
npm install -D nodemon
```

Run the project:
```
npm run dev
```


## How to Install and Push the files with GitHub

Install the files from GitHub
```
git clone -b <branch_name> <repository_url> .
```

Verify the branch.
```
git branch 
```

Install new modifications from GitHub.
```
git pull
```

Add all modified files on staging area.
```
git add .
```

Commit the files
```
git commit -m "Base projeto"
```

Push local commits to a remote repository (GitHub).
```
git push <remote> <branch>
git push origin develop
```