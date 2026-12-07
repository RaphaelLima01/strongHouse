-- CreateTable
CREATE TABLE `usuarios` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `nome` VARCHAR(191) NOT NULL,
    `email` VARCHAR(191) NOT NULL,
    `senhaHash` VARCHAR(191) NOT NULL,
    `telefone` VARCHAR(191) NULL,
    `foto` VARCHAR(191) NULL,
    `perfil` ENUM('ADMIN', 'PERSONAL', 'ALUNO') NOT NULL DEFAULT 'ALUNO',
    `funcao` VARCHAR(191) NULL,
    `dataContrato` DATETIME(3) NULL,
    `ativo` BOOLEAN NOT NULL DEFAULT true,
    `criadoEm` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `atualizadoEm` DATETIME(3) NOT NULL,

    UNIQUE INDEX `usuarios_email_key`(`email`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `exercicios` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `nome` VARCHAR(191) NOT NULL,
    `descricao` TEXT NULL,
    `imagem` VARCHAR(191) NULL,
    `grupoMuscular` VARCHAR(191) NULL,
    `criadoEm` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `treinos` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `nome` VARCHAR(191) NOT NULL,
    `descricao` TEXT NULL,
    `criadoEm` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `criadorId` INTEGER NOT NULL,
    `alunoId` INTEGER NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `treino_exercicios` (
    `treinoId` INTEGER NOT NULL,
    `exercicioId` INTEGER NOT NULL,
    `ordem` INTEGER NOT NULL DEFAULT 0,
    `series` INTEGER NOT NULL DEFAULT 3,
    `repeticoes` INTEGER NOT NULL DEFAULT 12,
    `intervaloSeg` INTEGER NOT NULL DEFAULT 60,
    `carga` VARCHAR(191) NULL,

    PRIMARY KEY (`treinoId`, `exercicioId`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `treinos` ADD CONSTRAINT `treinos_criadorId_fkey` FOREIGN KEY (`criadorId`) REFERENCES `usuarios`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `treinos` ADD CONSTRAINT `treinos_alunoId_fkey` FOREIGN KEY (`alunoId`) REFERENCES `usuarios`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `treino_exercicios` ADD CONSTRAINT `treino_exercicios_treinoId_fkey` FOREIGN KEY (`treinoId`) REFERENCES `treinos`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `treino_exercicios` ADD CONSTRAINT `treino_exercicios_exercicioId_fkey` FOREIGN KEY (`exercicioId`) REFERENCES `exercicios`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;
