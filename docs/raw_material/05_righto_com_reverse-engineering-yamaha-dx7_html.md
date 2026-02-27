# RAW DATA: http://www.righto.com/2021/11/reverse-engineering-yamaha-dx7.html
Source: http://www.righto.com/2021/11/reverse-engineering-yamaha-dx7.html
Fetched: 2026-02-27 (Partially Restored)

## Reverse-engineering the Yamaha DX7 synthesizer's sound chip from die photos
Ken Shirriff's blog (2021)

### Overview
The Yamaha DX7 digital synthesizer (1983) used two custom chips: 
1. **YM21290 EGS "envelope" chip**: Generated frequency and envelope data.
2. **YM21280 (OPS) "operator" chip**: Generated the sound waveforms using FM synthesis.

Ken Shirriff's analysis focuses on the **operator chip** and how it digitally produced sounds.

### Key Technical Findings
- **Implementation Strategy**: To handle 16 notes with 6 operators each (96 oscillators total) with 1980s CPUs, Yamaha used **sequential processing**. Instead of RAM, it used **96-stage shift registers** to hold phase values, cycling through them.
- **Logarithms and Exponentials**: The chip performs multiplication via addition using base-2 logarithms. It has lookup ROMs for $log_2(sin(x))$ and exponential ROMs for converting back to linear values. This avoids the high hardware cost of direct multipliers.
- **Waveform ROM**: Instead of storing $sin(x)$, it stores $log_2(sin(x))$ "for free" to facilitate volume scaling (envelope multiplication) as a simple addition of logs.
- **Hardware Architecture**:
  - **Phase Generator**: Implements 96 digital oscillators using a 96-stage shift register.
  - **Tone Generator**: Where modulation happens, converting phases to sine waves and applying envelopes.
  - **Shift Registers**: Efficient storage without addressing logic. Data constantly moves in cycles.
  - **Adders**: Used for phase accumulation and envelope application. Multi-bit adders are broken into stages to minimize carry propagation delay.

### The Die Layout
The chip contains:
- Large blocks of **shift registers** (Phase SR).
- Large **ROM blocks** (Sine ROM, Exponential ROMs).
- **Adders** and **Bit Shifters**.
- Quad In-Line Package (64-pin) despite its small physical size compared to 40-pin DIP.

### Summary
The DX7's sound is the result of extremely efficient hardware design that traded complex logic (multiplication) for lookup tables and sequential shift-register-based storage, allowing it to provide 16-note polyphony at an affordable price point in 1983.