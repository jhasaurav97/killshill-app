import { PrismaClient } from "@prisma/client";
import { getPrice } from "../lib/binance.service.js";
import { ApiError } from "../utils/api-error.js";

const prisma = new PrismaClient();

const createSignal = async (data) => {
    const {
        symbol,
        direction,
        entry_price,
        stop_loss,
        target_price,
        entry_time,
        expiry_time,
    } = data;

    if (
        !symbol ||
        !direction ||
        !entry_price ||
        !stop_loss ||
        !target_price ||
        !entry_time ||
        !expiry_time
    ) {
        throw new ApiError(400, "All fields are required");
    }

    if (!["BUY", "SELL"].includes(direction)) {
        throw new ApiError(400, "Direction must be BUY or SELL");
    }

    if (new Date(expiry_time) <= new Date(entry_time)) {
        throw new ApiError(400, "Expiry time must be after entry time");
    }

    if (direction === "BUY") {
        if (Number(stop_loss) >= Number(entry_price)) {
            throw new ApiError(400, "Stop loss must be less than entry price for BUY");
        }
        if (Number(target_price) <= Number(entry_price)) {
            throw new ApiError(400, "Target price must be greater than entry price for BUY");
        }
    }

    if (direction === "SELL") {
        if (Number(stop_loss) <= Number(entry_price)) {
            throw new ApiError(400, "Stop loss must be greater than entry price for SELL");
        }
        if (Number(target_price) >= Number(entry_price)) {
            throw new ApiError(400, "Target price must be less than entry price for SELL");
        }
    }

    const signal = await prisma.signal.create({
        data: {
            symbol: symbol.toUpperCase(),
            direction,
            entry_price,
            stop_loss,
            target_price,
            entry_time: new Date(entry_time),
            expiry_time: new Date(expiry_time),
        },
    });

    return signal;
};

const calculateStatusAndROI = (signal, currentPrice) => {
    const now = new Date();

    let status = signal.status;
    let roi = null;

    if (now > signal.expiry_time) {
        return {
            status: "EXPIRED",
            realized_roi: signal.realized_roi,
        };
    }

    if (
        signal.status === "TARGET_HIT" ||
        signal.status === "STOPLOSS_HIT"
    ) {
        return {
            status: signal.status,
            realized_roi: signal.realized_roi,
        };
    }

    if (signal.direction === "BUY") {
        if (currentPrice >= Number(signal.target_price)) {
            status = "TARGET_HIT";
            roi =
                ((currentPrice - Number(signal.entry_price)) /
                    Number(signal.entry_price)) *
                100;
        } else if (currentPrice <= Number(signal.stop_loss)) {
            status = "STOPLOSS_HIT";
            roi =
                ((currentPrice - Number(signal.entry_price)) /
                    Number(signal.entry_price)) *
                100;
        }
    }

    if (signal.direction === "SELL") {
        if (currentPrice <= Number(signal.target_price)) {
            status = "TARGET_HIT";
            roi =
                ((Number(signal.entry_price) - currentPrice) /
                    Number(signal.entry_price)) *
                100;
        } else if (currentPrice >= Number(signal.stop_loss)) {
            status = "STOPLOSS_HIT";
            roi =
                ((Number(signal.entry_price) - currentPrice) /
                    Number(signal.entry_price)) *
                100;
        }
    }

    return {
        status,
        realized_roi: roi !== null ? Number(roi.toFixed(2)) : null,
    };
};

const getAllSignals = async () => {
    const signals = await prisma.signal.findMany();

    const symbols = [...new Set(signals.map((s) => s.symbol))];

    const priceMap = {};

    for (let symbol of symbols) {
        priceMap[symbol] = await getPrice(symbol);
    }

    const updatedSignals = signals.map((signal) => {
        const currentPrice = priceMap[signal.symbol];

        const { status, realized_roi } = calculateStatusAndROI(
            signal,
            currentPrice
        );

        return {
            ...signal,
            current_price: currentPrice,
            status,
            realized_roi,
        };
    });

    return updatedSignals;
};

const getSignalById = async (id) => {
    const signal = await prisma.signal.findUnique({
        where: { id },
    });

    if (!signal) {
        throw new ApiError(404, "Signal not found");
    }

    return signal;
};

const deleteSignal = async (id) => {
    const signal = await prisma.signal.findUnique({
        where: { id },
    });

    if (!signal) {
        throw new ApiError(404, "Signal not found");
    }

    await prisma.signal.delete({
        where: { id },
    });

    return true;
};

const getSignalStatus = async (id) => {
    const signal = await prisma.signal.findUnique({
        where: { id },
    });

    if (!signal) {
        throw new ApiError(404, "Signal not found");
    }

    const currentPrice = await getPrice(signal.symbol);

    const { status, realized_roi } = calculateStatusAndROI(
        signal,
        currentPrice
    );

    return {
        symbol: signal.symbol,
        current_price: currentPrice,
        status,
        realized_roi,
    };
};

export { getAllSignals, createSignal, getSignalById, deleteSignal, getSignalStatus };