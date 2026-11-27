-- CreateEnum
CREATE TYPE "ItemCategory" AS ENUM ('SAUDE_MOBILIDADE', 'MOVEIS_UTENSILIOS', 'ALIMENTOS', 'ROUPAS');

-- CreateEnum
CREATE TYPE "ItemModality" AS ENUM ('EMPRESTIMO', 'DOACAO_DEFINITIVA');

-- CreateEnum
CREATE TYPE "DonationStatus" AS ENUM ('PENDENTE_ANALISE', 'APROVADA', 'RECUSADA', 'COLETA_AGENDADA', 'COLETADA');

-- CreateEnum
CREATE TYPE "CollectionStatus" AS ENUM ('AGENDADA', 'CONCLUIDA', 'CANCELADA');

-- CreateEnum
CREATE TYPE "CollectionType" AS ENUM ('COLETA_DOMICILIO', 'ENTREGA_SEDE');

-- CreateEnum
CREATE TYPE "RequestStatus" AS ENUM ('PENDENTE', 'ATENDIDA', 'CANCELADA');

-- CreateEnum
CREATE TYPE "InventoryStatus" AS ENUM ('TRIAGEM', 'HIGIENIZACAO', 'REFORMA', 'DISPONIVEL', 'EMPRESTADO', 'DOADO', 'BAIXADO');

-- CreateEnum
CREATE TYPE "LoanStatus" AS ENUM ('ATIVO', 'ATRASADO', 'DEVOLVIDO', 'CONCLUIDO_DOACAO');

-- CreateEnum
CREATE TYPE "RenewalStatus" AS ENUM ('PENDENTE', 'APROVADA', 'RECUSADA');

-- CreateTable
CREATE TABLE "donations" (
    "id" TEXT NOT NULL,
    "code" TEXT NOT NULL,
    "donor_id" TEXT NOT NULL,
    "conference_id" TEXT NOT NULL,
    "category" "ItemCategory" NOT NULL,
    "title" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "condition" TEXT,
    "quantity" INTEGER NOT NULL DEFAULT 1,
    "unit" TEXT,
    "expires_at" TIMESTAMP(3),
    "size" TEXT,
    "photos" TEXT[],
    "status" "DonationStatus" NOT NULL DEFAULT 'PENDENTE_ANALISE',
    "rejection_reason" TEXT,
    "rejection_notes" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "donations_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "collection_schedules" (
    "id" TEXT NOT NULL,
    "donation_id" TEXT NOT NULL,
    "address_id" TEXT,
    "type" "CollectionType" NOT NULL,
    "scheduled_date" TIMESTAMP(3) NOT NULL,
    "time_window" TEXT NOT NULL,
    "status" "CollectionStatus" NOT NULL DEFAULT 'AGENDADA',
    "collected_at" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "collection_schedules_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "donation_requests" (
    "id" TEXT NOT NULL,
    "code" TEXT NOT NULL,
    "requester_id" TEXT NOT NULL,
    "conference_id" TEXT NOT NULL,
    "address_id" TEXT NOT NULL,
    "category" "ItemCategory" NOT NULL,
    "item_title" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "quantity" INTEGER NOT NULL DEFAULT 1,
    "size" TEXT,
    "delivery_mode" "CollectionType" NOT NULL,
    "status" "RequestStatus" NOT NULL DEFAULT 'PENDENTE',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "donation_requests_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "inventory_items" (
    "id" TEXT NOT NULL,
    "asset_code" TEXT NOT NULL,
    "conference_id" TEXT NOT NULL,
    "donation_id" TEXT,
    "category" "ItemCategory" NOT NULL,
    "modality" "ItemModality" NOT NULL,
    "title" TEXT NOT NULL,
    "description" TEXT,
    "quantity" INTEGER NOT NULL DEFAULT 1,
    "unit" TEXT,
    "expires_at" TIMESTAMP(3),
    "size" TEXT,
    "status" "InventoryStatus" NOT NULL DEFAULT 'TRIAGEM',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "inventory_items_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "loans" (
    "id" TEXT NOT NULL,
    "code" TEXT NOT NULL,
    "inventory_item_id" TEXT NOT NULL,
    "beneficiary_id" TEXT NOT NULL,
    "request_id" TEXT,
    "modality" "ItemModality" NOT NULL,
    "quantity" INTEGER NOT NULL DEFAULT 1,
    "status" "LoanStatus" NOT NULL DEFAULT 'ATIVO',
    "start_date" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "due_date" TIMESTAMP(3),
    "returned_at" TIMESTAMP(3),
    "return_condition" TEXT,
    "return_checklist" JSONB,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "loans_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "renewal_requests" (
    "id" TEXT NOT NULL,
    "loan_id" TEXT NOT NULL,
    "status" "RenewalStatus" NOT NULL DEFAULT 'PENDENTE',
    "requested_due_date" TIMESTAMP(3),
    "approved_due_date" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "renewal_requests_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "renewal_messages" (
    "id" TEXT NOT NULL,
    "renewal_request_id" TEXT NOT NULL,
    "sender_id" TEXT NOT NULL,
    "content" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "renewal_messages_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "notifications" (
    "id" TEXT NOT NULL,
    "user_id" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "message" TEXT NOT NULL,
    "type" TEXT NOT NULL,
    "link" TEXT,
    "read_at" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "notifications_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "donations_code_key" ON "donations"("code");

-- CreateIndex
CREATE UNIQUE INDEX "collection_schedules_donation_id_key" ON "collection_schedules"("donation_id");

-- CreateIndex
CREATE UNIQUE INDEX "donation_requests_code_key" ON "donation_requests"("code");

-- CreateIndex
CREATE UNIQUE INDEX "inventory_items_asset_code_key" ON "inventory_items"("asset_code");

-- CreateIndex
CREATE UNIQUE INDEX "inventory_items_donation_id_key" ON "inventory_items"("donation_id");

-- CreateIndex
CREATE UNIQUE INDEX "loans_code_key" ON "loans"("code");

-- CreateIndex
CREATE UNIQUE INDEX "loans_request_id_key" ON "loans"("request_id");

-- AddForeignKey
ALTER TABLE "donations" ADD CONSTRAINT "donations_donor_id_fkey" FOREIGN KEY ("donor_id") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "donations" ADD CONSTRAINT "donations_conference_id_fkey" FOREIGN KEY ("conference_id") REFERENCES "conferences"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "collection_schedules" ADD CONSTRAINT "collection_schedules_donation_id_fkey" FOREIGN KEY ("donation_id") REFERENCES "donations"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "collection_schedules" ADD CONSTRAINT "collection_schedules_address_id_fkey" FOREIGN KEY ("address_id") REFERENCES "addresses"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "donation_requests" ADD CONSTRAINT "donation_requests_requester_id_fkey" FOREIGN KEY ("requester_id") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "donation_requests" ADD CONSTRAINT "donation_requests_conference_id_fkey" FOREIGN KEY ("conference_id") REFERENCES "conferences"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "donation_requests" ADD CONSTRAINT "donation_requests_address_id_fkey" FOREIGN KEY ("address_id") REFERENCES "addresses"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "inventory_items" ADD CONSTRAINT "inventory_items_conference_id_fkey" FOREIGN KEY ("conference_id") REFERENCES "conferences"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "inventory_items" ADD CONSTRAINT "inventory_items_donation_id_fkey" FOREIGN KEY ("donation_id") REFERENCES "donations"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "loans" ADD CONSTRAINT "loans_inventory_item_id_fkey" FOREIGN KEY ("inventory_item_id") REFERENCES "inventory_items"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "loans" ADD CONSTRAINT "loans_beneficiary_id_fkey" FOREIGN KEY ("beneficiary_id") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "loans" ADD CONSTRAINT "loans_request_id_fkey" FOREIGN KEY ("request_id") REFERENCES "donation_requests"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "renewal_requests" ADD CONSTRAINT "renewal_requests_loan_id_fkey" FOREIGN KEY ("loan_id") REFERENCES "loans"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "renewal_messages" ADD CONSTRAINT "renewal_messages_renewal_request_id_fkey" FOREIGN KEY ("renewal_request_id") REFERENCES "renewal_requests"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "renewal_messages" ADD CONSTRAINT "renewal_messages_sender_id_fkey" FOREIGN KEY ("sender_id") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "notifications" ADD CONSTRAINT "notifications_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;
