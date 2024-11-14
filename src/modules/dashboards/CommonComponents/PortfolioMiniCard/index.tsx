import { Typography } from "antd";
import { Fonts } from "@crema/constants/AppEnums";
import AppCard from "@crema/components/AppCard";
import {
  StyledDurationWrapper,
  StyledFlexContainer,
  StyledFlexWrapper,
  StyledFlexSuccessContainer,
  StyledToggleContainer,
  StyledTitleWrapper,
} from "../index.styled";
import { PortfolioDataType } from "@crema/types/models/dashboards/CRM";

type Props = {
  data: PortfolioDataType;
};

const PortfolioMiniCard = ({ data }: Props) => {
  return (
    <AppCard className="card-hover no-card-space "  >
      <StyledFlexWrapper>
        <StyledFlexContainer>
          

          <div style={{ marginRight: 8, overflow: "hidden" }}>
            <Typography.Title level={5}>
              {data.value}
            </Typography.Title>
            <StyledTitleWrapper>
              {data.name}
            </StyledTitleWrapper>
          </div>
        </StyledFlexContainer>
        <StyledToggleContainer>
          <StyledFlexSuccessContainer>
            {!data?.hidePercent && (
              <span style={{ marginRight: 4 }}>
                <img
                  src={
                    data.percentageChange > 0
                      ? "/assets/images/dashboard/up-arrow.svg"
                      : "/assets/images/dashboard/down-arrow.svg"
                  }
                  alt="up-icon"
                />
              </span>
            )}
            <span
              style={{
                marginLeft: 1,
                fontSize: 14,
                fontWeight: Fonts.BOLD,
                color: data.percentageChange > 0 ? "#11C15B" : "#F04F47",
              }}
            >
              {data.percentageChange > 0 ? "+" : ""}
              {data.percentageChange}%
            </span>
          </StyledFlexSuccessContainer>
          <StyledDurationWrapper>
            <span>
              {data.duration}
            </span>
          </StyledDurationWrapper>
        </StyledToggleContainer>
      </StyledFlexWrapper>
    </AppCard>
  );
};

export default PortfolioMiniCard;
