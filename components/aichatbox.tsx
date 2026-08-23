'use client';

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';

import {
  Bot,
  Check,
  ChevronDown,
  Download,
  FileArchive,
  FileImage,
  FileSpreadsheet,
  FileText,
  Loader2,
  Paperclip,
  RefreshCw,
  Send,
  Sparkles,
  Upload,
  X,
} from 'lucide-react';

import { apiUrl, getJobDetails, retryJob } from '@/lib/aaichat';
import { pollJob, Job } from '@/lib/job-poller'
import { useTheme } from '@/context/theme-context';

/* =========================================================
   TYPES
========================================================= */

type Role = 'assistant' | 'user';

type ChatFile = {
  name: string;
  size: number;
  type?: string;
};

type ChatMessage = {
  id: string;
  role: Role;
  text: string;

  file?: ChatFile | null;

  downloadUrl?: string | null;
  downloadLabel?: string;

  retryJobId?: string | null;

  showUploadHint?: boolean;
  missingDownloadUrl?: boolean;

  failed?: boolean;
};

type AIChatBoxProps = {
  theme?: { primary?: string; [key: string]: any };
  title?: string;
  suggestions?: string[];
  onConvert?: () => void;
};

type AIResponse = {
  type?: string;
  message?: string;
  text?: string;

  job_id?: string;
  jobId?: string;

  tool?: string;
  tool_name?: string;
  conversion_tool?: string;

  status?: string;
  progress?: number;

  job?: {
    id?: string;
    tool_name?: string;
    status?: string;
    progress?: number;
  };

  result?: unknown;
  data?: unknown;
};

/* =========================================================
   CONFIG
========================================================= */

const AI_CHAT_ENDPOINT = '/api/v1/ai-agent/chat/';

const DEFAULT_SUGGESTIONS = [
  'How do I convert a PDF?',
  'Convert my file to PDF',
  'Which formats are supported?',
  'Is my file private?',
];

/* =========================================================
   HELPERS
========================================================= */

function createId(prefix: string) {
  return `${prefix}-${Date.now()}-${Math.random()
    .toString(36)
    .slice(2, 8)}`;
}

function formatFileSize(bytes = 0) {
  const size = Number(bytes || 0);

  if (!size) {
    return '0 KB';
  }

  if (size < 1024 * 1024) {
    return `${Math.max(1, Math.round(size / 1024))} KB`;
  }

  return `${(size / (1024 * 1024)).toFixed(1)} MB`;
}

function getExtension(filename = '') {
  const clean = filename.toLowerCase().trim();
  const index = clean.lastIndexOf('.');

  if (index === -1) {
    return '';
  }

  return clean.slice(index + 1);
}

function getFileIcon(filename = '') {
  const ext = getExtension(filename);

  if (['xls', 'xlsx', 'csv', 'ods'].includes(ext)) {
    return FileSpreadsheet;
  }

  if (
    [
      'jpg',
      'jpeg',
      'png',
      'webp',
      'gif',
      'bmp',
      'heic',
      'heif',
      'tif',
      'tiff',
    ].includes(ext)
  ) {
    return FileImage;
  }

  if (['zip', 'rar', '7z'].includes(ext)) {
    return FileArchive;
  }

  return FileText;
}

function humanizeToolName(toolName = '') {
  if (!toolName) {
    return 'File conversion';
  }

  const labels: Record<string, string> = {
    pdf_to_word: 'PDF to Word',
    pdf_to_excel: 'PDF to Excel',
    pdf_to_powerpoint: 'PDF to PowerPoint',
    pdf_to_jpg: 'PDF to JPG',
    pdf_to_png: 'PDF to PNG',
    pdf_to_svg: 'PDF to SVG',
    pdf_to_tiff: 'PDF to TIFF',
    pdf_to_webp: 'PDF to WebP',
    pdf_to_bmp: 'PDF to BMP',
    pdf_to_gif: 'PDF to GIF',
    pdf_to_txt: 'PDF to TXT',
    pdf_to_html: 'PDF to HTML',
    pdf_to_zip: 'PDF to ZIP',

    word_to_pdf: 'Word to PDF',
    excel_to_pdf: 'Excel to PDF',
    powerpoint_to_pdf: 'PowerPoint to PDF',

    jpg_to_pdf: 'JPG to PDF',
    png_to_pdf: 'PNG to PDF',
    webp_to_pdf: 'WebP to PDF',
    tiff_to_pdf: 'TIFF to PDF',
    heic_to_pdf: 'HEIC to PDF',

    merge_pdf: 'Merge PDF',
    split_pdf: 'Split PDF',
    compress_pdf: 'Compress PDF',
    rotate_pdf: 'Rotate PDF',
    crop_pdf: 'Crop PDF',
    repair_pdf: 'Repair PDF',
    flatten_pdf: 'Flatten PDF',

    compress_image: 'Compress Image',
    convert_image: 'Convert Image',
    resize_image: 'Resize Image',
    crop_image: 'Crop Image',
    rotate_image: 'Rotate Image',
    remove_background: 'Remove Background',
  };

  if (labels[toolName]) {
    return labels[toolName];
  }

  return toolName
    .replace(/_/g, ' ')
    .replace(/\b\w/g, (char) => char.toUpperCase());
}

function normalizeResponse(payload: any): any {
  if (!payload) {
    return {};
  }

  if (
    payload.result &&
    typeof payload.result === 'object' &&
    !Array.isArray(payload.result)
  ) {
    return {
      ...payload,
      ...payload.result,
    };
  }

  if (
    payload.data &&
    typeof payload.data === 'object' &&
    !Array.isArray(payload.data)
  ) {
    return {
      ...payload,
      ...payload.data,
    };
  }

  if (
    payload.job &&
    typeof payload.job === 'object'
  ) {
    return {
      ...payload,
      ...payload.job,
    };
  }

  return payload;
}

function getJobId(payload: any): string | null {
  const data = normalizeResponse(payload);

  return (
    data?.job_id ||
    data?.jobId ||
    data?.job?.id ||
    null
  );
}

function getToolName(payload: any): string {
  const data = normalizeResponse(payload);

  return (
    data?.tool_name ||
    data?.tool ||
    data?.conversion_tool ||
    data?.job?.tool_name ||
    ''
  );
}

function getProgress(payload: any): number {
  const data = normalizeResponse(payload);

  const value =
    data?.progress ??
    data?.percentage ??
    data?.percent ??
    0;

  const number = Number(value);

  if (!Number.isFinite(number)) {
    return 0;
  }

  return Math.max(
    0,
    Math.min(100, Math.round(number))
  );
}

function getDownloadUrl(
  payload: any
): string | null {
  const data = normalizeResponse(payload);

  let url =
    data?.download_url ||
    data?.downloadUrl ||
    data?.file_url ||
    data?.fileUrl ||
    data?.output_url ||
    data?.outputUrl ||
    null;

  if (
    !url &&
    typeof data?.output_file === 'string'
  ) {
    url = data.output_file;
  }

  if (
    !url &&
    data?.output_file &&
    typeof data.output_file === 'object'
  ) {
    url =
      data.output_file.download_url ||
      data.output_file.downloadUrl ||
      data.output_file.url ||
      null;
  }

  if (
    !url &&
    data?.output &&
    typeof data.output === 'object'
  ) {
    url =
      data.output.download_url ||
      data.output.downloadUrl ||
      data.output.url ||
      null;
  }

  if (
    !url &&
    typeof data?.output_file_path === 'string'
  ) {
    url = data.output_file_path;
  }

  if (
    !url &&
    typeof data?.output_path === 'string'
  ) {
    url = data.output_path;
  }

  if (!url) {
    return null;
  }

  const stringUrl = String(url);

  if (
    stringUrl.startsWith('http://') ||
    stringUrl.startsWith('https://')
  ) {
    return stringUrl;
  }

  if (stringUrl.startsWith('/')) {
    return apiUrl(stringUrl);
  }

  if (
    stringUrl.startsWith('media/') ||
    stringUrl.startsWith('processed/') ||
    stringUrl.startsWith('uploads/')
  ) {
    return apiUrl(`/${stringUrl}`);
  }

  const mediaIndex =
    stringUrl.indexOf('/media/');

  if (mediaIndex !== -1) {
    return apiUrl(
      stringUrl.slice(mediaIndex)
    );
  }

  return stringUrl;
}

function getErrorMessage(error: unknown) {
  if (error instanceof Error) {
    return error.message;
  }

  return 'Something went wrong. Please try again.';
}

/* =========================================================
   COMPONENT
========================================================= */

export default function AIChatBox({
  theme,
  title = 'PDF Assistant',
  suggestions = DEFAULT_SUGGESTIONS,
  onConvert,
}: AIChatBoxProps) {
  const { theme: pageTheme } = useTheme();

  // Explicit `theme` prop (if passed) wins, otherwise fall back
  // to whatever the current page has set via usePageTheme().
  const activeTheme = theme || pageTheme;

  const primaryColor = activeTheme?.primary || '#D24726';

  const [isOpen, setIsOpen] =
    useState(false);

  const [message, setMessage] =
    useState('');

  const [isTyping, setIsTyping] =
    useState(false);

  const [attachedFile, setAttachedFile] =
    useState<File | null>(null);

  const [isConverting, setIsConverting] =
    useState(false);

  const [conversionJob, setConversionJob] =
    useState<Job | null>(null);

  const [messages, setMessages] =
    useState<ChatMessage[]>([
      {
        id: 'welcome',
        role: 'assistant',
        text:
          'Hi! I’m your file assistant. Upload a file and tell me what you want to do with it — for example, “Convert Excel to PDF”.',
      },
    ]);

  const fileInputRef =
    useRef<HTMLInputElement | null>(null);

  const messagesEndRef =
    useRef<HTMLDivElement | null>(null);

  const mountedRef =
    useRef(true);

  /* =======================================================
     CLEANUP
  ======================================================= */

  useEffect(() => {
    return () => {
      mountedRef.current = false;
    };
  }, []);

  /* =======================================================
     AUTO SCROLL
  ======================================================= */

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    messagesEndRef.current?.scrollIntoView({
      behavior: 'smooth',
      block: 'end',
    });
  }, [
    messages,
    isTyping,
    isConverting,
    isOpen,
  ]);

  /* =======================================================
     MOBILE BODY LOCK
  ======================================================= */

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const isMobile =
      window.matchMedia(
        '(max-width: 639px)'
      ).matches;

    if (!isMobile) {
      return;
    }

    const previousOverflow =
      document.body.style.overflow;

    document.body.style.overflow = 'hidden';

    return () => {
      document.body.style.overflow =
        previousOverflow;
    };
  }, [isOpen]);

  /* =======================================================
     ASSISTANT MESSAGE
  ======================================================= */

  const addAssistantMessage =
    useCallback(
      (
        text: string,
        extra: Partial<ChatMessage> = {}
      ) => {
        if (!mountedRef.current) {
          return;
        }

        setMessages((current) => [
          ...current,
          {
            id: createId('assistant'),
            role: 'assistant',
            text,
            ...extra,
          },
        ]);
      },
      []
    );

  /* =======================================================
     FILE ICON
  ======================================================= */

  const AttachedFileIcon =
    useMemo(() => {
      return attachedFile
        ? getFileIcon(attachedFile.name)
        : FileText;
    }, [attachedFile]);

  /* =======================================================
     QUICK ACTIONS
  ======================================================= */

  const quickActions =
    useMemo(() => {
      if (!attachedFile) {
        return [];
      }

      const ext =
        getExtension(
          attachedFile.name
        );

      const actions: Record<
        string,
        string[]
      > = {
        pdf: [
          'Convert PDF to Word',
          'Convert PDF to Excel',
          'Convert PDF to JPG',
        ],

        doc: [
          'Convert Word to PDF',
        ],

        docx: [
          'Convert Word to PDF',
        ],

        xls: [
          'Convert Excel to PDF',
        ],

        xlsx: [
          'Convert Excel to PDF',
        ],

        ppt: [
          'Convert PowerPoint to PDF',
        ],

        pptx: [
          'Convert PowerPoint to PDF',
        ],

        jpg: [
          'Convert JPG to PDF',
        ],

        jpeg: [
          'Convert JPG to PDF',
        ],

        png: [
          'Convert PNG to PDF',
        ],

        webp: [
          'Convert WebP to PDF',
        ],

        txt: [
          'Convert Text to PDF',
        ],

        csv: [
          'Convert CSV to Excel',
          'Convert Text to PDF',
        ],
      };

      return (
        actions[ext] || [
          'Convert this file to PDF',
          'Extract text from this file',
        ]
      );
    }, [attachedFile]);

  /* =======================================================
     FILE SELECT
  ======================================================= */

  const handleFileChange =
    useCallback(
      (
        event: React.ChangeEvent<HTMLInputElement>
      ) => {
        const file =
          event.target.files?.[0];

        if (!file) {
          return;
        }

        setAttachedFile(file);

        addAssistantMessage(
          `I’ve got "${file.name}". Now tell me what you want to do with it — for example, “Convert it to PDF” or “Extract the text”.`
        );

        event.target.value = '';
      },
      [addAssistantMessage]
    );

  /* =======================================================
     REMOVE FILE
  ======================================================= */

  const removeAttachedFile =
    useCallback(() => {
      if (
        isTyping ||
        isConverting
      ) {
        return;
      }

      setAttachedFile(null);
    }, [
      isTyping,
      isConverting,
    ]);

  /* =======================================================
     AI REQUEST
  ======================================================= */

  const sendAIRequest =
    useCallback(
      async (
        formData: FormData
      ): Promise<any> => {
        const response =
          await fetch(
            apiUrl(
              AI_CHAT_ENDPOINT
            ),
            {
              method: 'POST',
              headers: {
                Accept:
                  'application/json',
              },
              body: formData,
              cache: 'no-store',
            }
          );

        const text =
          await response.text();

        let data: any = null;

        if (text) {
          try {
            data = JSON.parse(text);
          } catch {
            data = {
              raw: text,
            };
          }
        }

        if (!response.ok) {
          throw new Error(
            data?.error?.message ||
              data?.detail ||
              data?.message ||
              `AI request failed with HTTP ${response.status}`
          );
        }

        return data;
      },
      []
    );

  /* =======================================================
     POLL JOB
  ======================================================= */

  const startJobPolling =
    useCallback(
      async (
        jobId: string,
        toolName: string
      ) => {
        if (!jobId) {
          return;
        }

        setIsConverting(true);

        setConversionJob({
          id: jobId,
          tool_name: toolName,
          status: 'PENDING',
          progress: 0,
        });

        try {
          const completedJob =
            await pollJob(jobId, {
              interval: 1200,
              timeout:
                5 * 60 * 1000,

              onUpdate: (job) => {
                if (!mountedRef.current) {
                  return;
                }

                setConversionJob({
                  ...job,
                  id: job.id || jobId,
                });
              },
            });

          if (!mountedRef.current) {
            return;
          }


console.log("FINAL COMPLETED JOB:", completedJob);
console.log("DOWNLOAD URL:", completedJob.download_url);

          setConversionJob(
            completedJob
          );

          setIsConverting(false);

          const downloadUrl =
            getDownloadUrl(
              completedJob
            );

          const label =
            humanizeToolName(
              completedJob.tool_name ||
                toolName
            );

          if (downloadUrl) {
            addAssistantMessage(
              `${label} completed successfully. Your file is ready to download.`,
              {
                downloadUrl,
                downloadLabel:
                  `Download ${label}`,
              }
            );
          } else {
            /*
              Backend serializer should normally
              provide download_url.
            */
            addAssistantMessage(
              `${label} completed successfully, but the server did not provide a download URL.`,
              {
                missingDownloadUrl: true,
              }
            );
          }

          return completedJob;
        } catch (error) {
          if (!mountedRef.current) {
            return null;
          }

          setIsConverting(false);

          setConversionJob(
            (current) =>
              current
                ? {
                    ...current,
                    status: 'FAILED',
                  }
                : null
          );

          const errorMessage =
            getErrorMessage(error);

          addAssistantMessage(
            errorMessage,
            {
              failed: true,
              retryJobId: jobId,
            }
          );

          return null;
        }
      },
      [addAssistantMessage]
    );

  /* =======================================================
     RETRY
  ======================================================= */

  const handleRetry =
    useCallback(
      async (jobId: string) => {
        if (
          !jobId ||
          isConverting ||
          isTyping
        ) {
          return;
        }

        setIsConverting(true);

        try {
          const retried =
            await retryJob(jobId);

          const newJobId =
            retried?.id ||
            jobId;

          const toolName =
            retried?.tool_name ||
            conversionJob?.tool_name ||
            '';

          addAssistantMessage(
            'Retry started. I’ll keep checking the job automatically.'
          );

          await startJobPolling(
            newJobId,
            toolName
          );
        } catch (error) {
          setIsConverting(false);

          addAssistantMessage(
            getErrorMessage(error),
            {
              failed: true,
              retryJobId: jobId,
            }
          );
        }
      },
      [
        isConverting,
        isTyping,
        conversionJob,
        addAssistantMessage,
        startJobPolling,
      ]
    );

  /* =======================================================
     SEND MESSAGE
  ======================================================= */

  const sendMessage =
    useCallback(
      async (
        value?: string
      ) => {
        const trimmed =
          String(
            value ?? message
          ).trim();

        if (
          !trimmed ||
          isTyping ||
          isConverting
        ) {
          return;
        }

        const lower =
          trimmed.toLowerCase();

        const fileActionWords = [
          'convert',
          'merge',
          'split',
          'compress',
          'rotate',
          'crop',
          'repair',
          'ocr',
          'extract',
          'resize',
          'remove background',
          'translate',
          'flatten',
        ];

        const looksLikeFileAction =
          fileActionWords.some(
            (word) =>
              lower.includes(word)
          );

        /*
          User requested a file operation
          without attaching a file.
        */
        if (
          looksLikeFileAction &&
          !attachedFile
        ) {
          setMessages(
            (current) => [
              ...current,
              {
                id: createId('user'),
                role: 'user',
                text: trimmed,
              },
              {
                id: createId(
                  'assistant'
                ),
                role: 'assistant',
                text:
                  'Sure! First upload the file you want to work with using the paperclip button below. Then tell me what you want to do with it.',
                showUploadHint: true,
              },
            ]
          );

          setMessage('');

          return;
        }

        const fileBeingSent =
          attachedFile;

        /*
          Add user message.
        */
        setMessages(
          (current) => [
            ...current,
            {
              id: createId('user'),
              role: 'user',
              text: trimmed,
              file:
                fileBeingSent
                  ? {
                      name:
                        fileBeingSent.name,
                      size:
                        fileBeingSent.size,
                      type:
                        fileBeingSent.type,
                    }
                  : null,
            },
          ]
        );

        setMessage('');
        setIsTyping(true);

        try {
          /*
            Build conversation history.
          */
          const history = [
            ...messages
              .filter(
                (item) =>
                  item.id !==
                  'welcome'
              )
              .map((item) => ({
                role: item.role,
                content: item.text,
              })),

            {
              role: 'user',
              content: trimmed,
            },
          ];

          const formData =
            new FormData();

          formData.append(
            'message',
            trimmed
          );

          formData.append(
            'messages',
            JSON.stringify(
              history
            )
          );

          if (fileBeingSent) {
            formData.append(
              'file',
              fileBeingSent,
              fileBeingSent.name
            );
          }

          const data =
            await sendAIRequest(
              formData
            );

          /*
            Backend accepted file/request.
          */
          if (
            fileBeingSent ===
            attachedFile
          ) {
            setAttachedFile(null);
          }

          const result =
            normalizeResponse(
              data
            );

          /*
            Normal assistant response.
          */
          const responseType =
            String(
              result?.type ||
                ''
            ).toLowerCase();

          if (
            responseType ===
              'message' ||
            responseType ===
              'chat'
          ) {
            addAssistantMessage(
              result?.message ||
                result?.text ||
                data?.message ||
                'I am ready to help you.'
            );

            return;
          }

          /*
            Detect job.
          */
          const jobId =
            getJobId(data);

          const toolName =
            getToolName(data);

          if (
            responseType ===
              'conversion' ||
            Boolean(jobId)
          ) {
            if (!jobId) {
              throw new Error(
                'The conversion was requested, but the server did not return a job ID.'
              );
            }

            const label =
              humanizeToolName(
                toolName
              );

            addAssistantMessage(
              result?.message ||
                `Got it! I’m processing your file with ${label}. You can follow the progress below.`
            );

            /*
              IMPORTANT:
              New centralized poller.
            */
            await startJobPolling(
              jobId,
              toolName
            );

            return;
          }

          /*
            Unknown but valid AI response.
          */
          addAssistantMessage(
            result?.message ||
              result?.text ||
              data?.message ||
              'I received your request, but I could not determine the next step.'
          );
        } catch (error) {
          console.error(
            'AI Agent request failed:',
            error
          );

          /*
            Restore file if AI request failed.
          */
          if (
            fileBeingSent &&
            !attachedFile
          ) {
            setAttachedFile(
              fileBeingSent
            );
          }

          addAssistantMessage(
            getErrorMessage(
              error
            ),
            {
              failed: true,
            }
          );
        } finally {
          if (
            mountedRef.current
          ) {
            setIsTyping(false);
          }
        }
      },
      [
        message,
        isTyping,
        isConverting,
        attachedFile,
        messages,
        sendAIRequest,
        addAssistantMessage,
        startJobPolling,
      ]
    );

  /* =======================================================
     SUBMIT
  ======================================================= */

  const submitMessage =
    useCallback(() => {
      void sendMessage();
    }, [sendMessage]);

  /* =======================================================
     RENDER
  ======================================================= */

  return (
    <div
      className="
        fixed
        inset-x-0
        top-3
        bottom-3
        z-[9999]
        flex
        flex-col
        items-end
        justify-end
        px-3
        sm:inset-x-auto
        sm:top-6
        sm:bottom-6
        sm:right-6
        sm:px-0
      "
      style={
        {
          '--chat-accent':
            primaryColor,
        } as React.CSSProperties
      }
    >
      {/* =================================================
          CHAT WINDOW
      ================================================= */}

      {isOpen && (
        <div
          role="dialog"
          aria-label={title}
          className="
            flex
            w-full
            max-w-[430px]
            flex-col
            overflow-hidden
            rounded-[22px]
            border
            border-slate-200
            bg-white
            shadow-[0_25px_80px_rgba(15,23,42,0.22)]

            h-full
            max-h-full

            sm:h-full
            sm:max-h-[680px]
            sm:w-[430px]
            sm:max-w-[430px]
            sm:rounded-[24px]
          "
        >
          {/* =============================================
              HEADER
          ============================================== */}

          <div
            className="
              relative
              shrink-0
              overflow-hidden
              px-4
              py-4
              text-white
              sm:px-5
              sm:py-5
            "
            style={{
              backgroundColor:
                'var(--chat-accent)',
            }}
          >
            <div
              className="
                absolute
                -right-10
                -top-12
                h-32
                w-32
                rounded-full
                bg-white/10
              "
            />

            <div
              className="
                relative
                flex
                items-center
                justify-between
                gap-3
              "
            >
              <div
                className="
                  flex
                  min-w-0
                  items-center
                  gap-3
                "
              >
                <div
                  className="
                    flex
                    h-10
                    w-10
                    shrink-0
                    items-center
                    justify-center
                    rounded-2xl
                    bg-white/15
                    ring-1
                    ring-white/25
                    sm:h-11
                    sm:w-11
                  "
                >
                  {isConverting ? (
                    <Loader2
                      className="
                        h-5
                        w-5
                        animate-spin
                        sm:h-6
                        sm:w-6
                      "
                    />
                  ) : (
                    <Bot
                      className="
                        h-5
                        w-5
                        sm:h-6
                        sm:w-6
                      "
                      strokeWidth={1.8}
                    />
                  )}
                </div>

                <div className="min-w-0">
                  <p
                    className="
                      truncate
                      text-sm
                      font-bold
                      tracking-tight
                    "
                  >
                    {title}
                  </p>

                  <div
                    className="
                      mt-1
                      flex
                      items-center
                      gap-1.5
                      text-[10px]
                      font-medium
                      text-white/80
                    "
                  >
                    <span
                      className="
                        h-1.5
                        w-1.5
                        shrink-0
                        rounded-full
                        bg-emerald-200
                        shadow-[0_0_0_3px_rgba(167,243,208,0.2)]
                      "
                    />

                    {isConverting
                      ? 'Processing your file...'
                      : 'Online and ready to help'}
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() =>
                  setIsOpen(false)
                }
                className="
                  shrink-0
                  rounded-xl
                  p-2
                  text-white/80
                  transition
                  hover:bg-white/15
                  hover:text-white
                  focus:outline-none
                  focus:ring-2
                  focus:ring-white/60
                "
                aria-label="Close chat"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
          </div>

          {/* =============================================
              MESSAGES
          ============================================== */}

          <div
            className="
              min-h-0
              flex-1
              overflow-y-auto
              bg-slate-50/70
              px-3
              py-4
              overscroll-contain
              sm:px-4
            "
          >
            <div className="space-y-4">
              {messages.map(
                (chatMessage) => {
                  const isUser =
                    chatMessage.role ===
                    'user';

                  const MessageFileIcon =
                    chatMessage.file
                      ? getFileIcon(
                          chatMessage.file
                            .name
                        )
                      : FileText;

                  return (
                    <div
                      key={
                        chatMessage.id
                      }
                      className={`flex ${
                        isUser
                          ? 'justify-end'
                          : 'justify-start'
                      }`}
                    >
                      <div
                        className={`
                          flex
                          max-w-[94%]
                          flex-col
                          ${
                            isUser
                              ? 'items-end'
                              : 'items-start'
                          }
                          sm:max-w-[92%]
                        `}
                      >
                        {!isUser && (
                          <div
                            className="
                              mb-1.5
                              flex
                              items-center
                              gap-1.5
                              px-1
                              text-[10px]
                              font-bold
                              uppercase
                              tracking-[0.12em]
                              text-slate-400
                            "
                          >
                            <Sparkles
                              className="h-3 w-3"
                              style={{
                                color:
                                  'var(--chat-accent)',
                              }}
                            />

                            Assistant
                          </div>
                        )}

                        <div
                          className={`
                            max-w-full
                            overflow-hidden
                            rounded-2xl
                            px-3.5
                            py-3
                            text-[13px]
                            leading-5
                            ${
                              isUser
                                ? 'rounded-br-md text-white shadow-sm'
                                : 'rounded-bl-md border border-slate-200 bg-white text-slate-600 shadow-sm'
                            }
                          `}
                          style={
                            isUser
                              ? {
                                  backgroundColor:
                                    'var(--chat-accent)',
                                }
                              : undefined
                          }
                        >
                          <div className="whitespace-pre-wrap break-words">
                            {
                              chatMessage.text
                            }
                          </div>

                          {chatMessage.file && (
                            <div
                              className="
                                mt-3
                                flex
                                min-w-0
                                items-center
                                gap-2
                                rounded-xl
                                bg-black/5
                                px-2.5
                                py-2
                              "
                            >
                              <div
                                className="
                                  flex
                                  h-8
                                  w-8
                                  shrink-0
                                  items-center
                                  justify-center
                                  rounded-lg
                                  bg-white/80
                                "
                              >
                                <MessageFileIcon
                                  className="h-4 w-4"
                                  style={{
                                    color:
                                      'var(--chat-accent)',
                                  }}
                                />
                              </div>

                              <div className="min-w-0 flex-1">
                                <p
                                  className="
                                    truncate
                                    text-[11px]
                                    font-semibold
                                  "
                                >
                                  {
                                    chatMessage
                                      .file
                                      .name
                                  }
                                </p>

                                <p className="text-[9px] opacity-70">
                                  {formatFileSize(
                                    chatMessage
                                      .file
                                      .size
                                  )}
                                </p>
                              </div>
                            </div>
                          )}

                          {chatMessage.downloadUrl && (
                            <a
                              href={
                                chatMessage.downloadUrl
                              }
                              target="_blank"
                              rel="noopener noreferrer"
                              download
                              className="
                                mt-3
                                flex
                                w-full
                                items-center
                                justify-center
                                gap-2
                                rounded-xl
                                px-3
                                py-2.5
                                text-xs
                                font-bold
                                text-white
                                transition
                                hover:brightness-95
                                active:scale-[0.99]
                              "
                              style={{
                                backgroundColor:
                                  'var(--chat-accent)',
                              }}
                            >
                              <Download className="h-4 w-4" />

                              {chatMessage.downloadLabel ||
                                'Download file'}
                            </a>
                          )}

                          {chatMessage.missingDownloadUrl && (
                            <div
                              className="
                                mt-3
                                rounded-xl
                                border
                                border-amber-100
                                bg-amber-50
                                px-3
                                py-2.5
                                text-[10px]
                                leading-4
                                text-amber-700
                              "
                            >
                              The conversion finished successfully, but the server did not provide a download URL.
                            </div>
                          )}

                          {chatMessage.retryJobId && (
                            <button
                              type="button"
                              onClick={() =>
                                void handleRetry(
                                  chatMessage.retryJobId!
                                )
                              }
                              disabled={
                                isConverting
                              }
                              className="
                                mt-3
                                flex
                                w-full
                                items-center
                                justify-center
                                gap-2
                                rounded-xl
                                border
                                border-slate-200
                                bg-white
                                px-3
                                py-2.5
                                text-xs
                                font-bold
                                text-slate-600
                                transition
                                hover:border-[var(--chat-accent)]
                                hover:text-[var(--chat-accent)]
                                disabled:cursor-not-allowed
                                disabled:opacity-50
                              "
                            >
                              <RefreshCw className="h-3.5 w-3.5" />

                              Try again
                            </button>
                          )}

                          {chatMessage.showUploadHint && (
                            <button
                              type="button"
                              onClick={() =>
                                fileInputRef.current?.click()
                              }
                              className="
                                mt-3
                                flex
                                w-full
                                items-center
                                justify-center
                                gap-2
                                rounded-xl
                                px-3
                                py-2.5
                                text-xs
                                font-bold
                                text-white
                                transition
                                hover:brightness-95
                              "
                              style={{
                                backgroundColor:
                                  'var(--chat-accent)',
                              }}
                            >
                              <Upload className="h-4 w-4" />

                              Upload a file
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                }
              )}

              {/* =========================================
                  TYPING
              ========================================= */}

              {isTyping && (
                <div
                  className="
                    flex
                    items-center
                    gap-2
                    px-2
                  "
                >
                  <div
                    className="
                      rounded-2xl
                      border
                      border-slate-200
                      bg-white
                      px-3
                      py-2
                      shadow-sm
                    "
                  >
                    <div className="flex items-center gap-1">
                      <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-slate-400 [animation-delay:-0.2s]" />
                      <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-slate-400 [animation-delay:-0.1s]" />
                      <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-slate-400" />
                    </div>
                  </div>
                </div>
              )}

              {/* =========================================
                  CONVERSION STATUS
              ========================================= */}

              {isConverting &&
                conversionJob && (
                  <div
                    className="
                      rounded-2xl
                      border
                      border-slate-200
                      bg-white
                      p-3
                      shadow-sm
                    "
                  >
                    <div className="flex items-start gap-3">
                      <div
                        className="
                          flex
                          h-9
                          w-9
                          shrink-0
                          items-center
                          justify-center
                          rounded-xl
                          text-white
                        "
                        style={{
                          backgroundColor:
                            'var(--chat-accent)',
                        }}
                      >
                        <Loader2 className="h-4 w-4 animate-spin" />
                      </div>

                      <div className="min-w-0 flex-1">
                        <div
                          className="
                            flex
                            items-center
                            justify-between
                            gap-2
                          "
                        >
                          <span
                            className="
                              min-w-0
                              truncate
                              text-[11px]
                              font-bold
                              text-slate-700
                            "
                          >
                            {humanizeToolName(
                              conversionJob.tool_name ||
                                ''
                            )}
                          </span>

                          <span
                            className="
                              shrink-0
                              text-[11px]
                              font-bold
                              text-slate-400
                            "
                          >
                            {Number(
                              conversionJob.progress ||
                                0
                            )}
                            %
                          </span>
                        </div>

                        <div
                          className="
                            mt-2
                            h-2
                            overflow-hidden
                            rounded-full
                            bg-slate-100
                          "
                        >
                          <div
                            className="
                              h-full
                              rounded-full
                              transition-all
                              duration-500
                            "
                            style={{
                              width: `${Math.min(
                                100,
                                Number(
                                  conversionJob.progress ||
                                    0
                                )
                              )}%`,
                              backgroundColor:
                                'var(--chat-accent)',
                            }}
                          />
                        </div>

                        <p
                          className="
                            mt-2
                            text-[10px]
                            text-slate-400
                          "
                        >
                          {Number(
                            conversionJob.progress ||
                              0
                          ) > 0
                            ? 'Almost there. Please wait...'
                            : 'Your file is in the processing queue...'}
                        </p>
                      </div>
                    </div>
                  </div>
                )}

              {/* =========================================
                  QUICK ACTIONS
              ========================================= */}

              {attachedFile &&
                !isConverting &&
                quickActions.length > 0 && (
                  <div
                    className="
                      rounded-2xl
                      border
                      border-slate-200
                      bg-white
                      p-3
                      shadow-sm
                    "
                  >
                    <div
                      className="
                        mb-2
                        flex
                        items-center
                        gap-2
                      "
                    >
                      <Sparkles
                        className="h-3.5 w-3.5"
                        style={{
                          color:
                            'var(--chat-accent)',
                        }}
                      />

                      <span
                        className="
                          text-[10px]
                          font-bold
                          uppercase
                          tracking-[0.12em]
                          text-slate-400
                        "
                      >
                        Quick actions
                      </span>
                    </div>

                    <div
                      className="
                        grid
                        grid-cols-1
                        gap-2
                        sm:grid-cols-2
                      "
                    >
                      {quickActions.map(
                        (action) => (
                          <button
                            key={action}
                            type="button"
                            disabled={
                              isTyping
                            }
                            onClick={() =>
                              void sendMessage(
                                action
                              )
                            }
                            className="
                              w-full
                              min-w-0
                              rounded-xl
                              border
                              border-slate-200
                              bg-slate-50
                              px-3
                              py-2
                              text-left
                              text-[10px]
                              font-semibold
                              text-slate-600
                              transition
                              hover:border-[var(--chat-accent)]
                              hover:bg-white
                              hover:text-[var(--chat-accent)]
                              disabled:opacity-50
                            "
                          >
                            {action}
                          </button>
                        )
                      )}
                    </div>
                  </div>
                )}

              {/* =========================================
                  SUGGESTIONS
              ========================================= */}

              {messages.length === 1 &&
                !attachedFile &&
                !isConverting && (
                  <div>
                    <p
                      className="
                        mb-2
                        px-1
                        text-[10px]
                        font-semibold
                        text-slate-400
                      "
                    >
                      Try asking
                    </p>

                    <div
                      className="
                        flex
                        flex-wrap
                        gap-2
                      "
                    >
                      {suggestions.map(
                        (suggestion) => (
                          <button
                            key={
                              suggestion
                            }
                            type="button"
                            disabled={
                              isTyping
                            }
                            onClick={() =>
                              void sendMessage(
                                suggestion
                              )
                            }
                            className="
                              rounded-full
                              border
                              border-slate-200
                              bg-white
                              px-3
                              py-2
                              text-left
                              text-[10px]
                              font-medium
                              text-slate-600
                              shadow-sm
                              transition
                              hover:border-[var(--chat-accent)]
                              hover:text-[var(--chat-accent)]
                              disabled:opacity-50
                            "
                          >
                            {suggestion}
                          </button>
                        )
                      )}
                    </div>
                  </div>
                )}

              <div
                ref={
                  messagesEndRef
                }
                className="h-1"
              />
            </div>
          </div>

          {/* =============================================
              INPUT
          ============================================== */}

          <div
            className="
              shrink-0
              border-t
              border-slate-100
              bg-white
              p-3
              pb-[max(12px,env(safe-area-inset-bottom))]
              sm:p-3.5
            "
          >
            {/* FILE CHIP */}

            {attachedFile && (
              <div
                className="
                  mb-2
                  flex
                  min-w-0
                  items-center
                  gap-2
                  rounded-xl
                  border
                  border-slate-200
                  bg-slate-50
                  px-3
                  py-2
                "
              >
                <div
                  className="
                    flex
                    h-8
                    w-8
                    shrink-0
                    items-center
                    justify-center
                    rounded-lg
                    bg-white
                  "
                >
                  <AttachedFileIcon
                    className="h-4 w-4"
                    style={{
                      color:
                        'var(--chat-accent)',
                    }}
                  />
                </div>

                <div className="min-w-0 flex-1">
                  <p
                    className="
                      truncate
                      text-[11px]
                      font-semibold
                      text-slate-700
                    "
                  >
                    {attachedFile.name}
                  </p>

                  <p className="text-[9px] text-slate-400">
                    {formatFileSize(
                      attachedFile.size
                    )}{' '}
                    · Ready to process
                  </p>
                </div>

                {!isConverting &&
                  !isTyping && (
                    <button
                      type="button"
                      onClick={
                        removeAttachedFile
                      }
                      className="
                        shrink-0
                        rounded-lg
                        p-1.5
                        text-slate-400
                        transition
                        hover:bg-white
                        hover:text-slate-700
                      "
                      aria-label="Remove file"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  )}
              </div>
            )}

            {/* INPUT BOX */}

            <div
              className="
                flex
                items-end
                gap-1.5
                rounded-2xl
                border
                border-slate-200
                bg-slate-50
                p-1.5
                transition
                focus-within:border-[var(--chat-accent)]
                focus-within:ring-2
                focus-within:ring-[var(--chat-accent)]/10
              "
            >
              <input
                ref={
                  fileInputRef
                }
                type="file"
                className="hidden"
                accept="
                  .pdf,
                  .doc,
                  .docx,
                  .xls,
                  .xlsx,
                  .ppt,
                  .pptx,
                  .jpg,
                  .jpeg,
                  .png,
                  .webp,
                  .gif,
                  .bmp,
                  .heic,
                  .heif,
                  .tif,
                  .tiff
                "
                onChange={
                  handleFileChange
                }
              />

              {/* ATTACH */}

              <button
                type="button"
                onClick={() =>
                  fileInputRef.current?.click()
                }
                disabled={
                  isConverting ||
                  isTyping
                }
                className="
                  mb-0.5
                  flex
                  h-9
                  w-9
                  shrink-0
                  items-center
                  justify-center
                  rounded-xl
                  text-slate-400
                  transition
                  hover:bg-white
                  hover:text-[var(--chat-accent)]
                  disabled:cursor-not-allowed
                  disabled:opacity-40
                  sm:h-10
                  sm:w-10
                "
                aria-label="Upload a file"
              >
                <Paperclip className="h-4 w-4" />
              </button>

              {/* TEXTAREA */}

              <textarea
                value={message}
                onChange={(event) =>
                  setMessage(
                    event.target.value
                  )
                }
                onKeyDown={(event) => {
                  if (
                    event.key ===
                      'Enter' &&
                    !event.shiftKey
                  ) {
                    event.preventDefault();
                    submitMessage();
                  }
                }}
                rows={1}
                disabled={
                  isConverting ||
                  isTyping
                }
                placeholder={
                  isConverting
                    ? 'Processing your file...'
                    : attachedFile
                    ? 'Tell me what to do with this file...'
                    : 'Upload a file or ask me anything...'
                }
                className="
                  max-h-24
                  min-h-[36px]
                  flex-1
                  resize-none
                  bg-transparent
                  px-1.5
                  py-2
                  text-[13px]
                  leading-5
                  text-slate-700
                  outline-none
                  placeholder:text-slate-400
                  disabled:cursor-not-allowed
                  disabled:opacity-60
                  sm:min-h-[40px]
                "
              />

              {/* SEND */}

              <button
                type="button"
                onClick={
                  submitMessage
                }
                disabled={
                  !message.trim() ||
                  isTyping ||
                  isConverting
                }
                className="
                  mb-0.5
                  flex
                  h-9
                  w-9
                  shrink-0
                  items-center
                  justify-center
                  rounded-xl
                  text-white
                  transition
                  hover:brightness-95
                  active:scale-95
                  disabled:cursor-not-allowed
                  disabled:opacity-40
                  sm:h-10
                  sm:w-10
                "
                style={{
                  backgroundColor:
                    'var(--chat-accent)',
                }}
                aria-label="Send message"
              >
                {isTyping ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Send className="h-4 w-4" />
                )}
              </button>
            </div>

            {/* FOOTER */}

            <div
              className="
                mt-2
                flex
                items-center
                justify-between
                gap-2
                px-1
              "
            >
              <p
                className="
                  min-w-0
                  truncate
                  text-[9px]
                  text-slate-400
                "
              >
                {attachedFile
                  ? 'File attached · Tell me what you want to do'
                  : 'Upload a file to get started'}
              </p>

              <p
                className="
                  hidden
                  shrink-0
                  text-[9px]
                  text-slate-300
                  sm:block
                "
              >
                Enter ↵
              </p>
            </div>
          </div>
        </div>
      )}

      {/* =====================================================
          CLOSED BUTTON
      ====================================================== */}

      {!isOpen && (
        <button
          type="button"
          onClick={() =>
            setIsOpen(true)
          }
          className="
            group
            flex
            max-w-[calc(100vw-24px)]
            items-center
            gap-2
            rounded-full
            border
            border-slate-200
            bg-white
            px-3
            py-2
            text-xs
            font-bold
            text-slate-700
            shadow-lg
            shadow-slate-900/10
            transition
            duration-200
            hover:-translate-y-0.5
            hover:shadow-xl
            focus:outline-none
            focus:ring-2
            focus:ring-[var(--chat-accent)]/30
          "
        >
          <span
            className="
              flex
              h-7
              w-7
              shrink-0
              items-center
              justify-center
              rounded-full
              text-white
            "
            style={{
              backgroundColor:
                'var(--chat-accent)',
            }}
          >
            <Sparkles className="h-3.5 w-3.5" />
          </span>

          <span className="truncate">
            AI File Assistant
          </span>

          <ChevronDown
            className="
              h-3.5
              w-3.5
              rotate-180
              shrink-0
              text-slate-400
            "
          />
        </button>
      )}

      {/* =====================================================
          OPEN CONVERTER
      ====================================================== */}

      {isOpen && (
        <button
          type="button"
          disabled={isConverting}
          onClick={() => {
            setIsOpen(false);
            onConvert?.();
          }}
          className="
            mt-2
            group
            flex
            max-w-[calc(100vw-24px)]
            items-center
            gap-2
            rounded-full
            border
            border-slate-200
            bg-white
            px-3
            py-2
            text-xs
            font-bold
            text-slate-700
            shadow-lg
            shadow-slate-900/10
            transition
            duration-200
            hover:-translate-y-0.5
            hover:shadow-xl
            focus:outline-none
            focus:ring-2
            focus:ring-[var(--chat-accent)]/30
            disabled:cursor-not-allowed
            disabled:opacity-50
          "
        >
          <span
            className="
              flex
              h-7
              w-7
              shrink-0
              items-center
              justify-center
              rounded-full
              text-white
            "
            style={{
              backgroundColor:
                'var(--chat-accent)',
            }}
          >
            <Check className="h-3.5 w-3.5" />
          </span>

          <span>
            Open converter
          </span>

          <ChevronDown
            className="
              h-3.5
              w-3.5
              rotate-180
              text-slate-400
            "
          />
        </button>
      )}
    </div>
  );
}