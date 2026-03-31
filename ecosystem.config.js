module.exports = {
    apps: [
        {
            name:"cloud-sql-auth-proxy",
            script: "./cloud-sql-proxy campusdocs:asia-southeast1:mysql-vm --private-ip",
            log_file: "./logs/cloud-sql-auth-proxy.log",
        },
        {
            name: "user-service",
            script: "java -jar user-service/target/user-service-0.0.1-SNAPSHOT.jar",
            log_file: "./logs/user-service.log",
            instances: 2
        },
        {
            name: "student-service",
            script: "java -jar student-service/target/student-service-0.0.1-SNAPSHOT.jar",
            log_file: "./logs/student-service.log",
            instances: 2
        },
        {
            name: "submission-service",
            script: "java -jar submission-service/target/submission-service-0.0.1-SNAPSHOT.jar",
            log_file: "./logs/submission-service.log",
            instances: 2
        },
        {
            name: "assignment-service",
            script: "java -jar assignment-service/target/assignment-service-0.0.1-SNAPSHOT.jar",
            log_file: "./logs/assignment-service.log",
            instances: 2
        },
        {
            name: "file-service",
            script: "java -jar file-service/target/file-service-0.0.1-SNAPSHOT.jar",
            log_file: "./logs/file-service.log",
            instances: 2
        }
    ]
}
