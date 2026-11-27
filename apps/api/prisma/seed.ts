import { PrismaClient, Role, ItemCategory, ItemModality, InventoryStatus, DonationStatus, LoanStatus } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
    const passwordHash = await bcrypt.hash('123456', 10);

    // Exemplo de upsert idempotente:
    const conference = await prisma.conference.upsert({
        where: { accessCode: 'VC-8942' },
        update: {},
        create: {
            name: 'Conferência N. S. das Graças',
            accessCode: 'VC-8942',
            city: 'Catanduva',
            state: 'SP',
            address: 'Rua Pernambuco, 140 - Centro',
        },
    });

    const vicentino = await prisma.user.upsert({
        where: { email: 'joao@vicentinos.org.br' },
        update: {},
        create: {
            name: 'João Silva',
            email: 'joao@vicentinos.org.br',
            phone: '(17) 99999-0001',
            passwordHash,
            role: Role.VICENTINO,
            conferenceId: conference.id,
        },
    });

    const donor = await prisma.user.upsert({
        where: { email: 'ana@email.com' },
        update: {},
        create: {
            name: 'Ana Ribeiro',
            email: 'ana@email.com',
            phone: '(17) 99999-0002',
            passwordHash,
            role: Role.CITIZEN,
        }
    })

    const requester = await prisma.user.upsert({
        where: { email: 'pedro@email.com' },
        update: {},
        create: {
            name: 'Pedro Henrique',
            email: 'pedro@email.com',
            phone: '(17) 99999-0003',
            passwordHash,
            role: Role.CITIZEN,
        }
    })

    const existingDonorAddress = await prisma.address.findFirst({
        where: { userId: donor.id },
    });

    if (!existingDonorAddress) {
        await prisma.address.create({
            data: {
                userId: donor.id,
                label: 'Minha casa',
                zipCode: '15800-010',
                street: 'Rua Santa Catarina',
                number: '245',
                neighborhood: 'Centro',
                city: 'Catanduva',
                state: 'SP',
                contactPhone: '(17) 99999-0002',
                isDefault: true,
            },
        });
    }

    const existingRequesterAddress = await prisma.address.findFirst({
        where: { userId: requester.id },
    });

    if (!existingRequesterAddress) {
        await prisma.address.create({
            data: {
                userId: requester.id,
                label: 'Minha casa',
                zipCode: '15800-200',
                street: 'Rua Belo Horizonte',
                number: '546',
                neighborhood: 'Centro',
                city: 'Catanduva',
                state: 'SP',
                contactPhone: '(17) 99999-0003',
                isDefault: true,
            },
        });
    }

    await prisma.donation.upsert({
        where: { code: 'DOA-1001' },
        update: {},
        create: {
            code: 'DOA-1001',
            donorId: donor.id,
            conferenceId: conference.id,
            category: ItemCategory.SAUDE_MOBILIDADE,
            title: 'Cadeira de rodas manual',
            description: 'Dobrável, em ótimo estado de conservação.',
            condition: 'Bom estado',
            photos: [],
            status: DonationStatus.PENDENTE_ANALISE,
        },
    });

    await prisma.donation.upsert({
        where: { code: 'DOA-1002' },
        update: {},
        create: {
            code: 'DOA-1002',
            donorId: donor.id,
            conferenceId: conference.id,
            category: ItemCategory.ALIMENTOS,
            quantity: 5,
            unit: 'cestas',
            expiresAt: new Date(Date.now() + 60 * 24 * 60 * 60 * 1000),
            title: 'Cesta básica completa',
            description: 'Carnes, Leite, Feijão, Arroz, Farinha, Batata, Pão francês, Café, Açúcar, Óleo, Manteiga',
            condition: 'Bom Estado',
            photos: [],
            status: DonationStatus.PENDENTE_ANALISE,
        },
    });

    const wheelchair = await prisma.inventoryItem.upsert({
        where: { assetCode: 'EQ-001' },
        update: {},
        create: {
            assetCode: 'EQ-001',
            conferenceId: conference.id,
            category: ItemCategory.SAUDE_MOBILIDADE,
            modality: ItemModality.EMPRESTIMO,
            title: 'Cadeira de rodas manual',
            quantity: 1,
            status: InventoryStatus.EMPRESTADO,
        },
    });

    await prisma.inventoryItem.upsert({
        where: { assetCode: 'MV-001' },
        update: {},
        create: {
            assetCode: 'MV-001',
            conferenceId: conference.id,
            category: ItemCategory.MOVEIS_UTENSILIOS,
            modality: ItemModality.DOACAO_DEFINITIVA,
            title: 'Armário de cozinha',
            description: 'Armário em MDF com 4 portas, revisado.',
            quantity: 1,
            status: InventoryStatus.DISPONIVEL,
        },
    });

    await prisma.inventoryItem.upsert({
        where: { assetCode: 'AL-001' },
        update: {},
        create: {
            assetCode: 'AL-001',
            conferenceId: conference.id,
            category: ItemCategory.ALIMENTOS,
            modality: ItemModality.DOACAO_DEFINITIVA,
            title: 'Cesta básica completa',
            quantity: 8,
            unit: 'cestas',
            expiresAt: new Date(Date.now() + 45 * 24 * 60 * 60 * 1000),
            status: InventoryStatus.DISPONIVEL,
        },
    });

    await prisma.inventoryItem.upsert({
        where: { assetCode: 'RP-001' },
        update: {},
        create: {
            assetCode: 'RP-001',
            conferenceId: conference.id,
            category: ItemCategory.ROUPAS,
            modality: ItemModality.DOACAO_DEFINITIVA,
            title: 'Kit roupas infantis',
            quantity: 6,
            unit: 'peças',
            size: 'Infantil 6-8 anos',
            status: InventoryStatus.DISPONIVEL,
        },
    });

    const threeDaysAgo = new Date(Date.now() - 3 * 24 * 60 * 60 * 1000);

    await prisma.loan.upsert({
        where: { code: 'EMP-1048' },
        update: {},
        create: {
            code: 'EMP-1048',
            inventoryItemId: wheelchair.id,
            beneficiaryId: requester.id,
            modality: ItemModality.EMPRESTIMO,
            quantity: 1,
            status: LoanStatus.ATRASADO,
            dueDate: threeDaysAgo,
        },
    });

    const existingNotification = await prisma.notification.findFirst({
        where: { userId: requester.id, type: 'LOAN_OVERDUE' },
    });

    if (!existingNotification) {
        await prisma.notification.create({
            data: {
                userId: requester.id,
                title: 'Empréstimo precisa de atenção',
                message: 'O empréstimo EMP-1048 (Cadeira de rodas manual) venceu há 3 dias. Solicite a renovação pelo chat ou agende a devolução.',
                type: 'LOAN_OVERDUE',
                link: '/emprestimos',
            },
        });
    }

    console.log('Seed concluído com sucesso!');
}

main()
    .catch((error) => {
        console.error('Erro no seed:', error);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });